export const Button = ({ className, size ="default", children}) => {
    const baseClasses = "relative overflow-hidden rounded-full px-4 py-2 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-white bg-blue-600 text-white hover:primary shadow-lg";

    
    const sizeClass = {
        sm:"px-4 py-2 text-sm",
        default: "px-6 py-3 text-base",
        lg: "px-s py-4 text-lg",
    };
    const classes =`${baseClasses} ${className} ${sizeClass[size]}` .trim();

    return (

        <button className={classes}>
            <span className="relative flex items-center justify-center gap-2">{children}</span>
        </button>
    )
}