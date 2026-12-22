import { Bow } from "@/components/bow";
import { LoginForm } from "@/components/login-form";
import { WrappingPaper } from "@/components/wrapping-paper";
import { THEMES, themeStyle } from "@/lib/theme";

const theme = THEMES[0];

export default function LoginPage() {
  return (
    <main
      style={themeStyle(theme)}
      className="relative grid min-h-dvh flex-1 place-items-center overflow-hidden px-5 pt-[calc(2.5rem+env(safe-area-inset-top))] pb-[calc(2.5rem+env(safe-area-inset-bottom))]"
    >
      <meta name="theme-color" content={theme.paper} />
      <WrappingPaper theme={theme} />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 w-10.5 -translate-x-1/2 bg-(--ribbon)"
      />
      <div className="relative w-full max-w-sm">
        <Bow
          color={theme.ribbon}
          tail={theme.ribbonDark}
          className="mx-auto -mb-5 size-44"
        />
        <div className="relative rounded-[1.75rem] bg-white px-6 pt-8.5 pb-7">
          <h1 className="font-display text-6xl leading-none text-(--paper)">
            Giftiva
          </h1>
          <p className="mt-2.5 mb-6.5 text-lg">
            Lo que nos gustaría que nos regalen.
          </p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
