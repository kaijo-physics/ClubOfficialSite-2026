export default function Container({
  children,
  size,
  className,
}: {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  switch (size) {
    case "sm":
      return (
        <div className={`mx-auto w-full max-w-2xl ${className}`}>
          {children}
        </div>
      );
    case "md":
      return (
        <div className={`mx-auto w-full max-w-2xl lg:max-w-4xl ${className}`}>
          {children}
        </div>
      );
    case "lg":
      return (
        <div className={`mx-auto w-full max-w-2xl lg:max-w-5xl ${className}`}>
          {children}
        </div>
      );
    default:
      return (
        <div className={`mx-auto w-full max-w-2xl lg:max-w-4xl ${className}`}>
          {children}
        </div>
      );
  }
}
