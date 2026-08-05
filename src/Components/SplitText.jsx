import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SplitText = ({
  text = '',
  className = '',
  delay = 50,
  startDelay = 0,
  duration = 1.25,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '-100px',
  textAlign = 'left',
  tag = 'p',
  highlightWords = [],
  highlightClass = 'text-primary glow-text',
  onLetterAnimationComplete,
  children
}) => {
  const ref = useRef(null);
  const animationCompletedRef = useRef(false);
  const onCompleteRef = useRef(onLetterAnimationComplete);
  const [fontsLoaded, setFontsLoaded] = useState(() => {
    if (typeof document !== 'undefined' && document.fonts) {
      return document.fonts.status === 'loaded';
    }
    return true;
  });

  useEffect(() => {
    onCompleteRef.current = onLetterAnimationComplete;
  }, [onLetterAnimationComplete]);

  useEffect(() => {
    if (fontsLoaded) return;
    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(() => setFontsLoaded(true));
    }
  }, [fontsLoaded]);

  useGSAP(
    () => {
      if (!ref.current || !fontsLoaded) return;
      if (animationCompletedRef.current) return;

      const el = ref.current;
      const targets = el.querySelectorAll('.split-char, .split-word');
      if (!targets.length) return;

      const startPct = (1 - threshold) * 100;
      const marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin);
      const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0;
      const marginUnit = marginMatch ? marginMatch[2] || 'px' : 'px';
      const sign =
        marginValue === 0
          ? ''
          : marginValue < 0
            ? `-=${Math.abs(marginValue)}${marginUnit}`
            : `+=${marginValue}${marginUnit}`;
      const start = `top ${startPct}%${sign}`;

      gsap.fromTo(
        targets,
        { ...from },
        {
          ...to,
          delay: startDelay,
          duration,
          ease,
          stagger: delay / 1000,
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
            fastScrollEnd: true,
          },
          onComplete: () => {
            animationCompletedRef.current = true;
            onCompleteRef.current?.();
          },
          willChange: 'transform, opacity',
          force3D: true,
        }
      );

      return () => {
        ScrollTrigger.getAll().forEach(st => {
          if (st.trigger === el) st.kill();
        });
      };
    },
    {
      dependencies: [
        text,
        delay,
        startDelay,
        duration,
        ease,
        splitType,
        JSON.stringify(from),
        JSON.stringify(to),
        threshold,
        rootMargin,
        fontsLoaded
      ],
      scope: ref
    }
  );

  const Tag = tag || 'p';
  const contentToRender = text || children;

  const renderSplitContent = () => {
    if (typeof contentToRender !== 'string') {
      return contentToRender;
    }

    const words = contentToRender.split(' ');

    if (splitType === 'words') {
      return words.map((word, wIdx) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9]/g, '');
        const isHighlighted = highlightWords.includes(cleanWord);
        return (
          <span
            key={wIdx}
            className={`split-word inline-block mr-[0.25em] will-change-transform ${
              isHighlighted ? highlightClass : ''
            }`}
          >
            {word}
          </span>
        );
      });
    }

    return words.map((word, wIdx) => {
      const cleanWord = word.replace(/[^a-zA-Z0-9]/g, '');
      const isHighlighted = highlightWords.includes(cleanWord);
      return (
        <span
          key={wIdx}
          className={`split-word inline-block whitespace-nowrap mr-[0.25em] ${
            isHighlighted ? highlightClass : ''
          }`}
        >
          {word.split('').map((char, cIdx) => (
            <span key={cIdx} className="split-char inline-block will-change-transform">
              {char}
            </span>
          ))}
        </span>
      );
    });
  };

  return (
    <Tag
      ref={ref}
      style={{
        textAlign,
        display: 'block',
        whiteSpace: 'normal',
        wordWrap: 'break-word',
        willChange: 'transform, opacity'
      }}
      className={`split-parent ${className}`}
    >
      {renderSplitContent()}
    </Tag>
  );
};

export default SplitText;
