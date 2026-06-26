import { cn } from "@/lib/utils";

type AnimateInProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

export function AnimateIn({ children, delay = 0, className }: AnimateInProps) {
  return (
    <div
      className={cn("animate-enter", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
