const sizes = {
  sm: "w-4 h-4",
  md: "w-8 h-8",
  lg: "w-12 h-12",
  xl: "w-16 h-16",
};

const Spinner = ({ size = "md", className = "" }) => {
  return (
    <div className={`${sizes[size]} ${className}`}>
      <svg className="animate-spin" viewBox="0 0 24 24">
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  );
};

// Full page loading spinner
export const PageLoader = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Spinner size="xl" className="text-blue-500 mx-auto" />
        <p className="mt-4 text-gray-500">Loading...</p>
      </div>
    </div>
  );
};

// Skeleton loader
export const Skeleton = ({ className = "", variant = "text" }) => {
  const variants = {
    text: "h-4 rounded",
    title: "h-6 rounded",
    avatar: "w-12 h-12 rounded-full",
    card: "h-48 rounded-xl",
    image: "aspect-[4/3] rounded-xl",
  };

  return <div className={`skeleton ${variants[variant]} ${className}`} />;
};

export default Spinner;
