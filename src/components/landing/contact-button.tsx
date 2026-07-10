import { ShimmerButton } from "@/components/ui/shimmer-button";
import { cn } from "@/lib/utils";

/** Digits only, with country code — e.g. 919876543210 for +91 98765 43210 */
const WHATSAPP_NUMBER = "919391783477";

const WHATSAPP_MESSAGE = "Hi Vijay..";

const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const RAYS_COLOR = "#F41100";

export function ContactButton({ className }: { className?: string }) {
  return (
    <ShimmerButton
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact on WhatsApp"
      shimmerColor={RAYS_COLOR}
      background="rgba(255, 255, 255, 1)"
      borderRadius="100px"
      shimmerDuration="2.5s"
      className={cn(
        "h-auto min-h-11 border-black/10 px-6 py-2.5 text-sm font-medium! text-black!",
        className
      )}
    >
      Let&apos;s have a talk
    </ShimmerButton>
  );
}
