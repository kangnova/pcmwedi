import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { majelis } from "@/lib/content";
import PasswordForm from "@/components/admin/password-form";

export const dynamic = "force-dynamic";

export default async function AkunPage() {
  const user = await getUser();
  if (!user) redirect("/admin/login");

  const lembagaNama = majelis.find((m) => m.slug === user.majelis_slug)?.nama;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-deeper">Akun Saya</h1>
        <p className="text-sm text-zinc-500">
          {user.username} · {user.role === "admin" ? "Admin" : lembagaNama}
        </p>
      </div>
      <PasswordForm />
    </div>
  );
}
