import { memo } from 'react';
import type { TConversation } from 'librechat-data-provider';
import type { AtomSetter } from '~/common';
import AddedConvo from './AddedConvo';

export default memo(function TextareaHeader({
  children,
  addedConvo,
  setAddedConvo,
}: {
  children?: React.ReactNode;
  addedConvo: TConversation | null;
  setAddedConvo: AtomSetter<TConversation | null>;
}) {
  if (!addedConvo && !children) {
    return null;
  }
  return (
    <div className="bg-surface-secondary-alt divide-border-light m-1.5 flex flex-col divide-y overflow-hidden rounded-t-2xl rounded-b-lg">
      {children}
      {addedConvo && <AddedConvo addedConvo={addedConvo} setAddedConvo={setAddedConvo} />}
    </div>
  );
});
