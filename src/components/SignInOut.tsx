"use client";

import type { ReactElement } from "react";
import { signIn, signOut } from "next-auth/react";

export function SignInOut({ userName }: { userName: string | null }): ReactElement {
  if (userName) {
    return (
      <button onClick={() => void signOut()} className="rounded bg-black text-white px-3 py-1.5 text-xs">
        Sign out ({userName.split(" ")[0]})
      </button>
    );
  }
  return (
    <button onClick={() => void signIn("google")} className="rounded border px-3 py-1.5 text-xs">
      Sign in with Google
    </button>
  );
}


