'use client';

type FieldRequirementIndicatorProps = {
  /** Renders a red `*` instead of the "(Optional)" hint. */
  required?: boolean;
  /** Set false when the annotation lives on the parent section header. */
  showIndicator?: boolean;
};

/** Renders a field's requirement annotation: a red `*`, "(Optional)", or nothing. */
export function FieldRequirementIndicator({
  required = false,
  showIndicator = true,
}: Readonly<FieldRequirementIndicatorProps>) {
  if (!showIndicator) {
    return null;
  }

  if (required) {
    return <span className='text-negative'>*</span>;
  }

  return (
    <span className='text-accent-4 text-body-medium-regular'>(Optional)</span>
  );
}
