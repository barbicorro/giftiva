import { CategoryField } from "@/modules/categories";
import { Field, Input, Textarea } from "@/shared/ui/forms/field";
import { PhotoPicker } from "@/shared/ui/forms/photo-picker";

import {
  GIFT_NAME_MAX_LENGTH,
  GIFT_REASON_MAX_LENGTH,
} from "../../application/schemas/gift.schema";
import type { Gift, GiftTemplate } from "../../domain/gift.entity";
import type { ListContext } from "../describe-audience";
import { priceToText } from "../format-price";
import { AudienceFields } from "./audience-fields";

type GiftFieldsProps = ListContext & {
  gift: Gift | undefined;
  template: GiftTemplate | undefined;
};

export function GiftFields(props: GiftFieldsProps) {
  const { template, ...context } = props;
  const { gift, owner, viewerId } = context;
  const initial: GiftTemplate = gift ?? template ?? {};
  const isMine = owner.id === viewerId;

  return (
    <>
      <Field label="¿Qué es?">
        <Input
          name="name"
          required
          maxLength={GIFT_NAME_MAX_LENGTH}
          defaultValue={initial.name}
          data-autofocus={gift ? undefined : ""}
        />
      </Field>
      <PhotoPicker
        name="photo"
        label="Foto"
        currentPath={initial.photoPath ?? null}
        shape="square"
        isCopy={!gift}
      />
      <PriceField defaultValue={priceToText(initial.price ?? null)} />
      <CategoryField defaultValue={initial.categoryId ?? null} />
      <LinkField defaultValue={initial.url ?? ""} />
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

function PriceField({ defaultValue }: { defaultValue: string }) {
  return (
    <Field label="Precio en pesos" optional>
      <Input
        name="price"
        inputMode="decimal"
        autoComplete="off"
        placeholder="45.000"
        defaultValue={defaultValue}
      />
    </Field>
  );
}

function LinkField({ defaultValue }: { defaultValue: string }) {
  return (
    <Field label="Link" optional>
      {/* type="text": con "url" el navegador rechaza un link sin https. */}
      <Input
        name="url"
        type="text"
        inputMode="url"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        defaultValue={defaultValue}
      />
    </Field>
  );
}
