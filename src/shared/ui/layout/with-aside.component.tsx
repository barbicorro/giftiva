import type { ReactNode } from "react";

type WithAsideProps = { aside: ReactNode; children: ReactNode };

/** Lo del costado va primero en el celular y a la derecha en la computadora. */
export function WithAside({ aside, children }: WithAsideProps) {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_--spacing(80)]">
      <div className="lg:sticky lg:top-24 lg:order-last lg:self-start">
        {aside}
      </div>
      {children}
    </div>
  );
}
