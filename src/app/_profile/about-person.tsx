"use client";

import { useState } from "react";

import { LikesView } from "@/modules/likes";
import {
  AboutNotes,
  BirthdayInfo,
  SizeList,
  type ThemedUser,
} from "@/modules/users";
import { cx } from "@/shared/styles/cx";
import { ToggleChevron } from "@/shared/ui/display/toggle-chevron";
import { Title } from "@/shared/ui/layout/title";

type AboutPersonProps = { person: ThemedUser; isMine: boolean };

/**
 * Lo que hay que saber para elegir bien. En la computadora está siempre a la
 * vista; en el celular se despliega, así los regalos quedan primero.
 */
export function AboutPerson({ person, isMine }: AboutPersonProps) {
  const [open, setOpen] = useState(false);
  const title = isMine ? "Sobre vos" : `Sobre ${person.name}`;

  return (
    <aside className="min-w-0 border-y border-line/30 py-2 lg:sticky lg:top-24 lg:order-last lg:self-start lg:border-y-0 lg:border-l lg:py-0 lg:pl-10">
      <Title as="h2">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="sobre"
          onClick={() => setOpen(!open)}
          className="flex min-h-12 w-full items-center justify-between gap-3 text-left lg:hidden"
        >
          {title}
          <ToggleChevron open={open} />
        </button>
        <span className="hidden min-h-11 items-center lg:flex">{title}</span>
      </Title>
      <div id="sobre" className={cx("lg:block", !open && "hidden")}>
        <LikesView ownerId={person.id} isMine={isMine} />
        <AboutNotes about={person.about} isMine={isMine} />
        <BirthdayInfo birthday={person.birthday} isMine={isMine} />
        <SizeList sizes={person.sizes} isMine={isMine} />
      </div>
    </aside>
  );
}
