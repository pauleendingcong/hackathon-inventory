'use client';

import { addDays, format } from 'date-fns';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { Button } from '@/components/custom/button';
import { Calendar } from '@/components/ui/calendar';

import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select';

const MONTHS = Array.from({ length: 12 }, (_, i) =>
  new Date(2020, i).toLocaleString('default', { month: 'long' }),
);

const YEARS = Array.from({ length: 15 }, (_, i) => 2025 + i);

export function DailyNavigator({
  date,
  setDateAction,
}: Readonly<{
  date: Date;
  setDateAction: (date: Date) => void;
}>) {
  const previousDay = () => setDateAction(addDays(date, -1));
  const nextDay = () => setDateAction(addDays(date, 1));

  return (
    <div className='flex items-center gap-x-1'>
      {/* Left Arrow */}
      <Button className='size-9 p-0' preset='c' onClick={previousDay}>
        <ChevronLeft />
      </Button>

      <Popover>
        <PopoverTrigger asChild>
          <Button
            preset='c'
            className='min-w-34 font-normal 2xl:min-w-40'
            startIcon={<CalendarDays />}
          >
            {format(date, 'dd-MM-yyyy')}
          </Button>
        </PopoverTrigger>

        <PopoverContent className='w-auto overflow-hidden p-0'>
          <Calendar
            mode='single'
            selected={date}
            onSelect={(d) => d && setDateAction(d)}
          />
        </PopoverContent>
      </Popover>

      {/* Right Arrow */}
      <Button className='size-9 p-0' preset='c' onClick={nextDay}>
        <ChevronRight />
      </Button>
    </div>
  );
}

export function MonthlyNavigator({
  month,
  setMonthAction,
  isNextDisabled,
  isPrevDisabled,
  maxDate,
  minDate,
}: Readonly<{
  month: Date;
  setMonthAction: (date: Date) => void;
  isNextDisabled?: boolean;
  isPrevDisabled?: boolean;
  maxDate?: Date;
  minDate?: Date;
}>) {
  const goPrev = () =>
    setMonthAction(new Date(month.getFullYear(), month.getMonth() - 1));

  const goNext = () =>
    setMonthAction(new Date(month.getFullYear(), month.getMonth() + 1));

  // Helper to check if a month/year combination is valid
  const isMonthDisabled = (monthIndex: number, year: number): boolean => {
    const testDate = new Date(year, monthIndex);

    if (maxDate) {
      if (testDate.getFullYear() > maxDate.getFullYear()) {
        return true;
      }
      if (
        testDate.getFullYear() === maxDate.getFullYear() &&
        testDate.getMonth() > maxDate.getMonth()
      ) {
        return true;
      }
    }

    if (minDate) {
      if (testDate.getFullYear() < minDate.getFullYear()) {
        return true;
      }
      if (
        testDate.getFullYear() === minDate.getFullYear() &&
        testDate.getMonth() < minDate.getMonth()
      ) {
        return true;
      }
    }

    return false;
  };

  const isYearDisabled = (year: number): boolean => {
    // Check if any month in this year would be valid
    if (maxDate && year > maxDate.getFullYear()) {
      return true;
    }
    if (minDate && year < minDate.getFullYear()) {
      return true;
    }
    return false;
  };

  // Handle month selection with validation
  const handleMonthChange = (monthIndex: string) => {
    if (!isMonthDisabled(Number.parseInt(monthIndex), month.getFullYear())) {
      setMonthAction(
        new Date(month.getFullYear(), Number.parseInt(monthIndex)),
      );
    }
  };

  // Handle year selection with validation
  const handleYearChange = (year: string) => {
    if (!isYearDisabled(Number.parseInt(year))) {
      setMonthAction(new Date(Number.parseInt(year), month.getMonth()));
    }
  };

  return (
    <div className='flex items-center justify-between gap-x-2'>
      {/* Left Arrow */}
      <Button
        className='size-9 p-0'
        preset='c'
        onClick={goPrev}
        disabled={isPrevDisabled}
      >
        <ChevronLeft />
      </Button>

      {/* Month + Year Select */}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            preset='c'
            className='text-normal-text min-w-48'
            startIcon={<CalendarIcon className='h-4! w-4!' />}
          >
            {MONTHS[month.getMonth()]} {month.getFullYear()}
          </Button>
        </PopoverTrigger>

        <PopoverContent className='flex w-72 items-center gap-x-2 p-4'>
          {/* MONTH SELECT */}
          <Select
            value={String(month.getMonth())}
            onValueChange={handleMonthChange}
          >
            <SelectTrigger className='flex-1'>
              <SelectValue placeholder='Month' />
            </SelectTrigger>
            <SelectContent>
              {MONTHS.map((m, i) => (
                <SelectItem
                  key={m}
                  value={String(i)}
                  disabled={isMonthDisabled(i, month.getFullYear())}
                >
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* YEAR SELECT */}
          <Select
            value={String(month.getFullYear())}
            onValueChange={handleYearChange}
          >
            <SelectTrigger className='flex-1'>
              <SelectValue placeholder='Year' />
            </SelectTrigger>
            <SelectContent>
              {YEARS.map((y) => (
                <SelectItem
                  key={y}
                  value={String(y)}
                  disabled={isYearDisabled(y)}
                >
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </PopoverContent>
      </Popover>

      {/* Right Arrow */}
      <Button
        className='size-9 p-0'
        preset='c'
        onClick={goNext}
        disabled={isNextDisabled}
      >
        <ChevronRight className='h-4 w-4' />
      </Button>
    </div>
  );
}
