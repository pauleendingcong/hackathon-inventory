'use client';

import { useRouter } from 'nextjs-toploader/app';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { authClient } from '@/lib/auth-client';
import { useUser } from '@/contexts/SessionWrapper';
import { camelCaseSplitter } from '@/lib/utils/camelCaseSplitter';
import { toast } from 'sonner';
import Link from 'next/link';

export default function UserAvatar() {
  const user = useUser();

  const router = useRouter();

  const handleSignout = () => {
    const result = authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push('/sign-in');
        },
      },
    });

    toast.promise(result, {
      loading: 'Signing out',
      success: 'Signed out successfully!',
      error: 'Failed signing out',
    });
  };

  // Generate a default avatar URL based on user's name or initials
  const getDefaultAvatar = () => {
    const name = user?.name ?? 'User';
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=7a9800&color=fff&size=85`;
  };

  const avatarSrc = user?.image ?? getDefaultAvatar();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <div className='hover:bg-accent flex cursor-pointer items-center gap-x-2 rounded-sm p-2 duration-200'>
          <Avatar>
            <AvatarImage src={avatarSrc} alt='profile-picture' />
            <AvatarFallback>LF</AvatarFallback>
          </Avatar>

          <div className='2xl:can yxt-base flex flex-col text-start text-sm'>
            {/* NAME PLACEHOLDER */}

            <span>{user?.fullName}</span>
            <span className='text-muted-foreground capitalize'>
              {camelCaseSplitter(user?.role)}
            </span>
          </div>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className='min-w-40 cursor-pointer' align='end'>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Link href='/account'>My Account</Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuGroup onClick={handleSignout}>
          <DropdownMenuItem>Log out</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
