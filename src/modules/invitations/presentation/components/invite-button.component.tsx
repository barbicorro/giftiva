"use client";

import { UserPlus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/shared/ui/actions/button.component";

import { useCreateInvitation } from "../hooks/use-create-invitation";
import { InviteDialog } from "./invite-dialog.component";

export function InviteButton() {
  const [open, setOpen] = useState(false);
  const { link, error, mutate } = useCreateInvitation();

  // Un link nuevo cada vez, porque cada uno sirve para una sola persona.
  function handleOpen() {
    mutate();
    setOpen(true);
  }

  return (
    <>
      <Button onClick={handleOpen}>
        <UserPlus aria-hidden="true" className="size-5" />
        Invitar
      </Button>
      {open && (
        <InviteDialog
          link={link}
          error={error}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
