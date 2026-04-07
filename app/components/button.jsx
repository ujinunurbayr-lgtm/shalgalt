export default function Button({
  children,
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        px-5 py-2 bg-blue-500 text-white font-medium rounded-md
        hover:bg-blue-600
    focus:ring-2 focus:ring-blue-400 focus:ring-offset-1
        transition-colors duration-200
        ${className}
      `}
    >
      {children}
    </button>
  );
}
