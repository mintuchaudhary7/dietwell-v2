"use client";

export default function Card({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={`bg-card text-card-foreground flex flex-col gap-6 rounded-xl border ${className || ""}`}
      {...props}
    >
      {children}
    </div>
  );
}
