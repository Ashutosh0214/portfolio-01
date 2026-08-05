import { motion } from "framer-motion";

export const ScrollReveal = ({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  y = 40,
  once = false, // false allows re-animating smoothly when scrolling up into view!
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1.0],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
