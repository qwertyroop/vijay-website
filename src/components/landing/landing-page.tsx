import { AnimateIn } from "@/components/landing/animate-in";
import { HeroVideo } from "@/components/landing/hero-video";
import { NewsletterForm } from "@/components/landing/newsletter-form";
import { SocialLinks } from "@/components/landing/social-links";

export function LandingPage() {
  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background max-lg:flex-col-reverse">
      <main
        aria-label="PARV KASLIWAL landing page"
        className="flex min-h-0 min-w-0 flex-[0_0_60%] items-center justify-start px-6 py-8 font-sans text-white sm:px-10 lg:px-[clamp(2.5rem,6vw,5rem)] lg:py-[clamp(1.5rem,4vw,4rem)] max-lg:flex-1 max-lg:overflow-y-auto max-lg:overscroll-none"
      >
        <div className="flex w-full max-w-xl flex-col items-start gap-6 text-left lg:gap-8">
          <AnimateIn delay={0}>
            <header className="flex flex-col items-start gap-2.5">
              <img
                src="/assets/parvco-logo.png"
                alt=""
                width={1600}
                height={784}
                decoding="async"
                fetchPriority="high"
                className="h-9 w-auto sm:h-10 lg:h-11"
              />
              <p className="text-[0.7rem] font-light tracking-[0.28em] text-white uppercase sm:text-xs">
                PARV KASLIWAL
              </p>
            </header>
          </AnimateIn>

          <AnimateIn delay={100}>
            <h1 className="flex max-w-[20ch] flex-col gap-0.5 text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.12] tracking-tight text-white lg:max-w-[18ch]">
              <span>
                Documenting my jour
                <span className="headline-letter-gap">n</span>ey
              </span>
              <span>towards my dreams</span>
            </h1>
          </AnimateIn>

          <AnimateIn delay={200}>
            <SocialLinks />
          </AnimateIn>

          <AnimateIn delay={300} className="w-full">
            <NewsletterForm />
          </AnimateIn>

          <AnimateIn delay={400} className="w-full pt-1">
            <footer>
              <p className="text-xs font-light text-white/50">
                &copy; 2026 Parv Kasliwal
              </p>
            </footer>
          </AnimateIn>
        </div>
      </main>

      <HeroVideo />
    </div>
  );
}
