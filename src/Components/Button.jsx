export const Button = ({ className = "", size = "default", children, href, onClick, type = "button" }) => {
    const baseClasses =
        "relative inline-flex items-center justify-center gap-2 rounded-full font-medium focus:outline-none focus-visible:ring-2 shadow-lg overflow-hidden";

    const baseStyle = {
        backgroundColor: "var(--color-primary)",
        color: "#fff",
    };

    const sizeClass = {
        sm: "px-4 py-2 text-sm",
        default: "px-6 py-3 text-base",
        lg: "px-6 py-4 text-lg",
    };

    const classes = `${baseClasses} ${sizeClass[size] || sizeClass.default} ${className}`.trim();

    if (href) {
        return (
            <a href={href} className={classes} onClick={onClick} style={baseStyle}>
                <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
            </a>
        );
    }

    return (
        <button type={type} className={classes} onClick={onClick} style={baseStyle}>
            <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
        </button>
    );
};