import { Star } from "lucide-react";

import { cx } from "@/shared/styles/cx";
import { IconButton } from "@/shared/ui/actions/icon-button";

type FeatureButtonProps = {
  giftName: string;
  isFeatured: boolean;
  disabled: boolean;
  onToggle: () => void;
};

/** Una estrella sobre la foto, llena si el regalo está destacado. */
export function FeatureButton(props: FeatureButtonProps) {
  const { giftName, isFeatured, disabled, onToggle } = props;

  return (
    <IconButton
      label={`Destacar ${giftName}`}
      icon={Star}
      aria-pressed={isFeatured}
      disabled={disabled}
      onClick={onToggle}
      className={cx(
        "absolute top-1.5 right-1.5 bg-white shadow-sm",
        isFeatured && "text-paper [&_svg]:fill-current",
      )}
    />
  );
}
