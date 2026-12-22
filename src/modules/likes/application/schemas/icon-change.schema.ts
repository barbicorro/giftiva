import { parseImageFile } from "@/core/images/parse-image-change";
import { fail, ok, type Result } from "@/core/result";
import { textField } from "@/core/validation";

import type { IconChange } from "../../domain/icon-change";

const PRESET_CHANGE = /^preset:([a-z0-9-]{1,40})$/;
const INVALID_ICON = "Elegí un ícono de la lista.";

/** Lee lo que manda `IconPicker`: `icon_change` y el archivo en `icon`. */
export async function parseIconChange(
  form: FormData,
): Promise<Result<IconChange>> {
  const change = textField(form, "icon_change");
  if (change === "" || change === "keep") return ok({ kind: "keep" });
  if (change === "remove") return ok({ kind: "remove" });
  if (change === "upload") {
    const image = await parseImageFile(form.get("icon"));
    return image.ok ? ok({ kind: "upload", image: image.data }) : image;
  }

  const name = PRESET_CHANGE.exec(change)?.[1];
  return name ? ok({ kind: "preset", name }) : fail(INVALID_ICON);
}
