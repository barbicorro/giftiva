import type { FriendGiftResult as Result } from "../hooks/use-friend-gift";
import { ClaimedToast } from "./claimed-toast";
import { OwnGiftSheet } from "./own-gift-sheet";

type FriendGiftResultProps = Result & { viewerId: string };

/** La hoja y el aviso de `useFriendGift`. */
export function FriendGiftResult(props: FriendGiftResultProps) {
  const { viewerId, copied, isClaimed, onCopyEnd, onClaimSeen } = props;

  return (
    <>
      <OwnGiftSheet
        viewerId={viewerId}
        isOpen={copied !== null}
        template={copied ?? undefined}
        onClose={onCopyEnd}
      />
      {isClaimed && <ClaimedToast onDone={onClaimSeen} />}
    </>
  );
}
