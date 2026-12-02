'use client';

import { FieldRequirementIndicator } from './FieldRequirementIndicator';

type FormSectionHeaderProps = {
  title: string;
  required?: boolean;
  showIndicator?: boolean;
};

/**
 * Heading for a group of related fields (e.g. "Shift Duration").
 * The requirement indicator belongs here, not on the individual children.
 */
export function FormSectionHeader({
  title,
  required = false,
  showIndicator = true,
}: Readonly<FormSectionHeaderProps>) {
  return (
    <p className='text-body-medium-bold text-accent-6 m-0 flex items-center gap-1'>
      {title}
      <FieldRequirementIndicator
        required={required}
        showIndicator={showIndicator}
      />
    </p>
  );
}
