"use client";

import { CategoryField } from "@/modules/categories";
import { Field, Input, Textarea } from "@/shared/ui/forms/field.component";
import { PhotoPicker } from "@/shared/ui/forms/photo-picker.component";

import {
  type Gift,
  GIFT_NAME_MAX_LENGTH,
  GIFT_REASON_MAX_LENGTH,
  type GiftTemplate,
} from "../../domain/gift.entity";
import type { ListContext } from "../describe-audience";
import { useGiftDraft } from "../hooks/use-gift-draft";
import { AudienceFields } from "./audience-fields.component";

type GiftFieldsProps = ListContext & {
  gift: Gift | undefined;
  template: GiftTemplate | undefined;
};

export function GiftFields(props: GiftFieldsProps) {
  const { template, ...context } = props;
  const { gift, owner, viewerId } = context;
  const initial: GiftTemplate = gift ?? template ?? {};
  const draft = useGiftDraft(initial);
  const isMine = owner.id === viewerId;

  return (
    <>
      <LinkField {...draft.link} status={draft.status} isNew={!gift} />
      <Field label="¿Qué es?">
        <Input
          name="name"
          required
          maxLength={GIFT_NAME_MAX_LENGTH}
          value={draft.name.value}
          onChange={(event) => draft.name.onChange(event.target.value)}
        />
      </Field>
      <PhotoPicker
        name="photo"
        label="Foto"
        currentPath={initial.photoPath ?? null}
        shape="square"
        suggestion={draft.photo}
        isCopy={!gift}
      />
      <PriceField {...draft.price} />
      <CategoryField defaultValue={initial.categoryId ?? null} />
      <AudienceFields {...context} />
      <Field
        label={isMine ? "Por qué te gusta" : "Por qué le gustaría"}
        optional
      >
        <Textarea
          name="reason"
          rows={4}
          maxLength={GIFT_REASON_MAX_LENGTH}
          defaultValue={gift?.reason ?? ""}
        />
      </Field>
    </>
  );
}

type DraftFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

function PriceField({ value, onChange }: DraftFieldProps) {
  return (
    <Field label="Precio en pesos" optional>
      <Input
        name="price"
        inputMode="decimal"
        autoComplete="off"
        placeholder="45.000"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  );
}

type LinkFieldProps = DraftFieldProps & {
  status: string | null;
  isNew: boolean;
};

function LinkField({ value, onChange, status, isNew }: LinkFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Field label="Link" optional>
        {/* type="text": con "url" el navegador rechaza un link sin https. */}
        <Input
          name="url"
          type="text"
          inputMode="url"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="Pegalo y se completa lo demás"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          data-autofocus={isNew ? "" : undefined}
        />
      </Field>
      {/* Vacío sigue en la página: si no, el lector de pantalla no lee el primer aviso. */}
      <output className="text-sm text-ink-soft empty:sr-only">{status}</output>
    </div>
  );
}
