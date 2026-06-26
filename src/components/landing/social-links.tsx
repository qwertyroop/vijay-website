import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const socialLinks = [
  {
    href: "https://www.instagram.com/parvco/",
    label: "@parvco",
    ariaLabel: "PARVCO on Instagram",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="fill-current">
        <path d="M7.8 2h8.4A5.81 5.81 0 0 1 22 7.8v8.4a5.81 5.81 0 0 1-5.8 5.8H7.8A5.81 5.81 0 0 1 2 16.2V7.8A5.81 5.81 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
      </svg>
    ),
  },
  {
    href: "https://x.com/Parvco",
    label: "@Parvco",
    ariaLabel: "PARVCO on X",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="fill-current">
        <path d="M13.76 10.62 20.63 2h-1.63l-5.97 7.49L8.27 2H2.78l7.2 11.32L2.78 22h1.63l6.3-7.9 5.04 7.9h5.49l-7.48-11.38Zm-2.23 2.8-.73-1.13L5 3.32h2.49l4.68 7.24.73 1.13 6.1 9.44h-2.49l-4.98-7.71Z" />
      </svg>
    ),
  },
  {
    href: "https://www.youtube.com/@parvkasliwal",
    label: "@parvkasliwal",
    ariaLabel: "PARVCO on YouTube",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="fill-current">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.13C19.52 3.57 12 3.57 12 3.57s-7.52 0-9.4.5A3 3 0 0 0 .5 6.2 31.42 31.42 0 0 0 0 12a31.42 31.42 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.13c1.88.5 9.4.5 9.4.5s7.52 0 9.4-.5a3 3 0 0 0 2.1-2.13A31.42 31.42 0 0 0 24 12a31.42 31.42 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
      </svg>
    ),
  },
] as const;

export function SocialLinks({ className }: { className?: string }) {
  return (
    <nav
      className={cn("flex flex-wrap gap-2.5", className)}
      aria-label="Social links"
    >
      {socialLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.ariaLabel}
          className={cn(
            buttonVariants({ variant: "secondary" }),
            "landing-control h-auto min-h-11 rounded-full px-4 py-2.5 font-light! hover:scale-[1.03]"
          )}
        >
          {link.icon}
          {link.label}
        </a>
      ))}
    </nav>
  );
}
