import Link from "next/link";

import type { Person } from "@/lib/data";
import { SIZES } from "@/lib/sizes";

/** Los talles cargados. Sin ninguno, no se muestra. */
export function SizeCard({
  person,
  isMine,
}: {
  person: Person;
  isMine: boolean;
}) {
  const sizes = SIZES.filter(({ field }) => person[field]);
  if (sizes.length === 0) return null;

  return (
    <div className="card mt-3">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-(--paper)">Talles</h3>
        {isMine && (
          <Link
            href="/configuracion"
            aria-label="Editar talles"
            className="btn-link inline-flex items-center"
          >
            Editar
          </Link>
        )}
      </div>
      <dl className="mt-2 flex flex-wrap gap-x-7 gap-y-3">
        {sizes.map(({ field, label }) => (
          <div key={field}>
            <dt>{label}</dt>
            <dd className="text-[1.375rem] leading-tight font-bold wrap-anywhere">
              {person[field]}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
