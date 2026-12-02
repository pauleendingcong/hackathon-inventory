import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select';

export default function DateFrequency({
  value,
  onChange,
}: Readonly<{
  value: string;
  onChange: (v: 'daily' | 'monthly') => void;
}>) {
  return (
    <Select
      value={value}
      onValueChange={(v) => onChange(v as 'daily' | 'monthly')}
    >
      <SelectTrigger className='min-w-26'>
        <SelectValue placeholder='Select frequency' />
      </SelectTrigger>

      <SelectContent align='start'>
        <SelectItem value='daily'>Daily</SelectItem>
        <SelectItem value='monthly'>Monthly</SelectItem>
      </SelectContent>
    </Select>
  );
}
