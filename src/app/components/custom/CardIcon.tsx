import { type LucideIcon } from 'lucide-react';

export const CardIcon = ({ icon: Icon }: { icon: LucideIcon }) => {
  return (
    <div className='bg-primary-1/10 text-primary-1 border-primary-1/20 flex-1 rounded border p-1'>
      <Icon className='h-4! w-4!' />
    </div>
  );
};
