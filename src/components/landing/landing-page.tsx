import { AnimateIn } from "@/components/landing/animate-in";
import { ContactButton } from "@/components/landing/contact-button";
import { LightRays } from "@/components/landing/light-rays";
import { VideoGrid } from "@/components/landing/video-grid";
import { WorkedWith } from "@/components/landing/worked-with";
import { TextAnimate } from "@/components/ui/text-animate";

export function LandingPage() {
  return (
    <div className="relative w-full bg-background pb-24">
      <section className="relative flex min-h-dvh w-full flex-col">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-dvh w-full"
          aria-hidden="true"
        >
          <LightRays
            raysOrigin="top-center"
            raysColor="#F41100"
            raysSpeed={0.5}
            lightSpread={1.2}
            rayLength={1.8}
            followMouse={true}
            mouseInfluence={0.08}
            noiseAmount={0.05}
            distortion={0}
            saturation={1.2}
            fadeDistance={1.2}
            className="custom-rays"
          />
        </div>

        <main
          aria-label="Landing page"
          className="landing-panel relative z-10 flex min-h-0 w-full flex-1 flex-col px-6 pt-16 pb-8 font-sans sm:px-10 sm:pt-20 lg:px-[clamp(2.5rem,6vw,5rem)] lg:pt-[200px] lg:pb-[clamp(1.5rem,4vw,4rem)]"
        >
          <div className="flex flex-1 flex-col items-center justify-center">
            <div className="flex w-full max-w-5xl flex-col items-center gap-6 text-center text-white lg:gap-8">
              <h1 className="landing-headline mx-auto text-center font-medium leading-[1.12] text-white tracking-[-0.01em]">
                <TextAnimate
                  as="span"
                  by="word"
                  animation="blurInUp"
                  once
                  duration={0.5}
                  className="landing-headline-line whitespace-nowrap!"
                >
                  I'm The Editor
                </TextAnimate>
                <TextAnimate
                  as="span"
                  by="word"
                  animation="blurInUp"
                  once
                  delay={0.2}
                  duration={0.5}
                  className="landing-headline-line whitespace-nowrap!"
                >
                  Entrepreneurs Vouch For
                </TextAnimate>
              </h1>

              <AnimateIn delay={100}>
                <WorkedWith />
              </AnimateIn>
            </div>
          </div>
        </main>

        <div className="relative z-10 w-full shrink-0">
          <VideoGrid />
        </div>
      </section>

      <footer className="flex w-full justify-center px-6 py-8">
        <p className="text-xs font-light text-white/50">
          Website built by{" "}
          <a
            href="https://www.instagram.com/vetcha.roopesh?igsh=bzV4OGRjcTlkdTFp"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 underline-offset-2 transition-colors hover:text-white hover:underline"
          >
            Roopesh Vetcha
          </a>
        </p>
      </footer>

      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center">
        <div className="pointer-events-auto">
          <ContactButton />
        </div>
      </div>
    </div>
  );
}
