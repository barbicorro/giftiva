import Link from "next/link";

type SwitchLinkProps = { question: string; label: string; href: string };

/** Lleva de entrar a crear la cuenta, y al revés. */
export function SwitchLink({ question, label, href }: SwitchLinkProps) {
  return (
    <p className="mt-1 text-center text-ink-soft">
      {question}{" "}
      <Link
        href={href}
        className="inline-block py-2 font-bold text-paper underline-offset-4 hover:underline"
      >
        {label}
      </Link>
    </p>
  );
}
