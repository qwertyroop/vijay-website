import { AnimateIn } from "@/components/landing/animate-in";
import { HeroVideo } from "@/components/landing/hero-video";
import { SocialLinks } from "@/components/landing/social-links";
import { WorkedWith } from "@/components/landing/worked-with";

export function LandingPage() {
  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background max-lg:flex-col-reverse">
      <main
        aria-label="PARV KASLIWAL landing page"
        className="landing-panel flex min-h-0 min-w-0 flex-[0_0_60%] flex-col overflow-y-auto overscroll-none px-6 py-8 font-sans sm:px-10 lg:px-[clamp(2.5rem,6vw,5rem)] lg:py-[clamp(1.5rem,4vw,4rem)] max-lg:flex-1"
      >
        <div className="flex flex-1 flex-col justify-center">
          <div className="flex w-full max-w-xl flex-col items-start gap-6 text-left text-white lg:gap-8">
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
              <h1 className="flex max-w-lg flex-col gap-0.5 text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.12] tracking-tight text-white">
                <span>
                  Documenting my jour
                  <span className="headline-letter-gap">n</span>ey
                </span>
                <span>towards my dreams</span>
              </h1>
            </AnimateIn>

            <AnimateIn delay={200}>
              <WorkedWith />
            </AnimateIn>
          </div>
        </div>

        <AnimateIn delay={300} className="w-full max-w-xl shrink-0 pt-8">
          <footer className="flex flex-col items-start gap-4">
            <SocialLinks />
            <p className="text-xs font-light text-white/50">
              &copy; 2026 Parv Kasliwal
            </p>
          </footer>
        </AnimateIn>
      </main>

      <HeroVideo />
    </div>
  );
}
