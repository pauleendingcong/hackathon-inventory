import { Spinner } from '../ui/spinner';

interface LoadingProps {
  title: string;
  description: string;
}

export function Loading({ title, description }: Readonly<LoadingProps>) {
  return (
    <div className='flex h-full flex-col items-center justify-center'>
      <Spinner />
      <p className='mt-4 font-medium'>{title}</p>
      <p className='text-md text-gray-600'>{description}</p>
    </div>
  );
}
