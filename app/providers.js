/*
I did this because I cannot use useClient in my layout coz of the title tags...
 */
"use client";

import { SessionProvider } from "next-auth/react";

export default function Providers({ children, session }) {
  return <SessionProvider session={session}>{children}</SessionProvider>;
}