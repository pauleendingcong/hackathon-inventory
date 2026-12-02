import { type InputVariant } from '@/components/custom/input';

/**
 * Picks the `Input` variant for a react-hook-form field.
 *
 * A dirtied field (its value no longer matches the form's `defaultValues`)
 * renders with the `newData` styling so reviewers can spot what changed.
 * An explicit `variant` from the caller always wins, which lets a form opt out
 * or force the highlight for values it computes itself.
 */
export function resolveInputVariant(
  isDirty: boolean,
  variant?: InputVariant,
): InputVariant {
  if (variant) {
    return variant;
  }
  return isDirty ? 'newData' : 'default';
}
