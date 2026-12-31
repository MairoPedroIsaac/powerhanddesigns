"use client";

import { useActionState } from "react";
import { signIn } from "../actions";

export default function LoginForm() {
  const [error, action, pending] = useActionState(signIn, "");
  return (
    <form action={action}>
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required autoFocus />
      <button disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
      <p role="alert">{error}</p>
    </form>
  );
}
