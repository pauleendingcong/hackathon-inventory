type FormPrimitive = string | number | boolean | bigint;

const PRIMITIVE_TYPES = new Set(['string', 'number', 'boolean', 'bigint']);

const isFormPrimitive = (value: unknown): value is FormPrimitive =>
  PRIMITIVE_TYPES.has(typeof value);

/**
 * Normalises a form field value into a string array.
 * - Arrays are returned as-is (already a multi-value selection).
 * - A truthy primitive becomes a single-element array.
 * - Anything falsy, or a non-primitive that has no meaningful string form,
 *   becomes an empty array.
 *
 * Extracted to avoid the nested-ternary form (`isArray ? v : v ? [v] : []`)
 * that several form controls previously duplicated inline.
 */
export function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value as string[];
  }
  if (!value || !isFormPrimitive(value)) {
    return [];
  }
  return [String(value)];
}
