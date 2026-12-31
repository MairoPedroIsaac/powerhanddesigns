import { redirect } from "next/navigation";
import { StudioLogo } from "@/components/icons";
import { isSignedIn } from "@/lib/server/session";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  if (await isSignedIn()) redirect("/admin");
  return (
    <main className="login">
      <StudioLogo />
      <h1>Form entries</h1>
      <LoginForm />
    </main>
  );
}
