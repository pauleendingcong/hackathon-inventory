// Pauleen Dingcong

import { redirect } from "next/navigation";

export default function Page() {
  const session = false

  if (session) {
    redirect('/dashboard');
  } else {
    redirect('/sign-in');
  }
}