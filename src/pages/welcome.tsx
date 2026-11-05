import { useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { motion } from "motion/react";
import { Navigate, useNavigate } from "react-router";
import { HeroArt } from "@/components/brand/hero-art";
import { Logo } from "@/components/brand/logo";
import { SplashScreen } from "@/components/layout/states";
import { Button } from "@/components/ui/button";
import { LegalFooter } from "./legal-footer";
import { useProfileState } from "@/hooks/queries";
import { storedUserId } from "@/lib/query-cache";

const fade = (delay: number) => ({
  initial: { opacity: 0.4, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function WelcomePage() {
  const navigate = useNavigate();
  // A first visit (no session stored yet) can't have a finished profile: show the page at once instead
  // of waiting for the anonymous sign-in and the profile (RootLayout lets /willkommen through for that).
  const [fresh] = useState(() => !storedUserId());
  const { data, isPending } = useProfileState({ enabled: !fresh });
  if (isPending && !fresh) return <SplashScreen />;
  if (data?.onboardingCompleted) return <Navigate to="/" replace />;

  return (
    <main className="grain mx-auto flex min-h-dvh w-full max-w-xl flex-col overflow-hidden px-6 pt-safe pb-safe md:max-w-2xl lg:grid lg:max-w-6xl lg:grid-cols-2 lg:grid-rows-[auto_1fr_1fr] lg:gap-x-20 lg:px-12">
      <motion.div {...fade(0)} className="flex justify-center pt-6 lg:col-span-2 lg:justify-start">
        <Logo />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-6 w-full max-w-[300px] sm:max-w-[330px] lg:row-span-2 lg:my-auto lg:max-w-[440px] lg:justify-self-center"
      >
        <HeroArt />
      </motion.div>

      <div className="mt-8 text-center lg:mt-0 lg:self-end lg:text-left">
        <motion.h1 {...fade(0.15)} className="text-balance font-serif text-[36px] leading-[1.08] text-charcoal sm:text-[42px] lg:text-[56px]">
          Wein finden, der wirklich zu dir passt.
        </motion.h1>
        <motion.p {...fade(0.25)} className="mx-auto mt-4 max-w-sm text-pretty text-[16px] leading-relaxed text-taupe lg:mx-0 lg:max-w-md lg:text-[18px]">
          Kein Weinwissen nötig. Entdecke in wenigen Schritten deinen persönlichen Geschmack.
        </motion.p>
      </div>

      <motion.div {...fade(0.35)} className="mt-auto pt-8 pb-6 lg:mt-0 lg:max-w-md lg:self-start lg:pt-10">
        <Button block onClick={() => navigate("/onboarding")}>
          Meinen Geschmack entdecken <ArrowRight />
        </Button>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-[13px] text-taupe">
          <Clock className="size-3.5" /> Nur 6 kurze Fragen – dauert etwa 1 Minute
        </p>
        <LegalFooter className="mt-6" />
      </motion.div>
    </main>
  );
}
