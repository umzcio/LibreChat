import { atom } from 'jotai';
import { atomWithReset, atomFamily } from 'jotai/utils';
import type { Artifact } from '~/common';
import { logger } from '~/utils';

export type ArtifactPanelMode = 'side' | 'fullscreen';

const artifactsPanelMode = atom<ArtifactPanelMode>('side');
artifactsPanelMode.debugLabel = 'artifactsPanelMode';

const artifactsState = atomWithReset<Record<string, Artifact | undefined> | null>(null);
artifactsState.debugLabel = 'artifactsState';

const currentArtifactId = atomWithReset<string | null>(null);
currentArtifactId.debugLabel = 'currentArtifactId';

const artifactsVisibility = atom<boolean>(true);
artifactsVisibility.debugLabel = 'artifactsVisibility';

const visibleArtifacts = atomWithReset<Record<string, Artifact | undefined> | null>(null);
visibleArtifacts.debugLabel = 'visibleArtifacts';

/**
 * Per-artifact-id slice of `artifactsState`. Used by `ToolArtifactCard`
 * for self-heal registration: the card subscribes only to its own
 * entry, so the registration effect re-runs deterministically when the
 * entry is wiped (e.g. by `useArtifacts`'s panel-unmount cleanup) or
 * when the artifact's content meaningfully changes — instead of firing
 * on every parent render via a no-deps `useEffect`.
 */
const artifactByIdSelector = atomFamily((artifactId: string) => {
  const derived = atom((get) => {
    const artifacts = get(artifactsState);
    return artifacts?.[artifactId];
  });
  derived.debugLabel = 'artifactByIdSelector';
  return derived;
});

/**
 * One-shot signal that an attachment's deferred preview just transitioned
 * from `pending` to `ready` during the current session — keyed by
 * `[messageId, file_id]`. The same file can appear in more than one response;
 * a historical card must not consume a live response's pending signal.
 *
 * The preview-sync hook flips this to `true` on the pending→ready edge.
 * `ToolArtifactCard` reads it for the same owning message; if set, it
 * auto-opens the panel (even when no submission is in flight) and then
 * resets the flag, so later mounts of that response do not steal focus.
 *
 * Why a separate signal rather than reusing `mountedDuringStreamRef`:
 * the deferred render can complete *after* the SSE stream has closed,
 * so the card mounts with `isSubmitting === false` and the existing
 * focus/open path skips. Without this signal, a freshly resolved
 * artifact would render in place but not auto-open — which is exactly
 * the bug the deferred-preview flow was designed to mask in the first
 * place. Auto-open ONLY on the pending→ready edge means a user
 * scrolling through history doesn't get the panel popping open every
 * time a previously resolved chip enters the viewport.
 */
const previewJustResolved = atomFamily(
  (_key: [messageId: string, fileId: string]) => {
    const a = atom<boolean>(false);
    a.debugLabel = 'previewJustResolved';
    return a;
  },
  (a, b) => a[0] === b[0] && a[1] === b[1],
);

export {
  artifactsPanelMode,
  artifactsState,
  currentArtifactId,
  artifactsVisibility,
  visibleArtifacts,
  artifactByIdSelector,
  previewJustResolved,
};
