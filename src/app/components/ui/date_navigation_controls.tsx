import { MonthlyNavigator } from '@/components/ui/date-navigator';

interface DateNavigationControlsProps {
  frequency: 'monthly';
  month: Date;
  onMonthChange: (month: Date) => void;
  maxDate?: Date;
  minDate?: Date;
}

export default function DateNavigationControls({
  frequency: _frequency,
  month,
  onMonthChange,
  maxDate,
  minDate,
}: Readonly<DateNavigationControlsProps>) {
  const isNextDisabled = maxDate
    ? month.getFullYear() > maxDate.getFullYear() ||
      (month.getFullYear() === maxDate.getFullYear() &&
        month.getMonth() >= maxDate.getMonth())
    : false;

  const isPrevDisabled = minDate
    ? month.getFullYear() < minDate.getFullYear() ||
      (month.getFullYear() === minDate.getFullYear() &&
        month.getMonth() <= minDate.getMonth())
    : false;

  return (
    <div className='flex items-center gap-x-4'>
      {/* Only the 'monthly' frequency is supported today, so this always renders */}
      <MonthlyNavigator
        month={month}
        setMonthAction={onMonthChange}
        isNextDisabled={isNextDisabled}
        isPrevDisabled={isPrevDisabled}
        maxDate={maxDate}
        minDate={minDate}
      />
    </div>
  );
}
