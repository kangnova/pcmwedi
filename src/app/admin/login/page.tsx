import { redirect } from "next/navigation";
import Image from "next/image";
import { getUser } from "@/lib/auth";
import LoginForm from "@/components/admin/login-form";

export default async function LoginPage() {
  const user = await getUser();
  if (user) redirect("/admin");

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-deeper via-brand-dark to-brand px-4">
      <div className="w-full max-w-sm rounded-2xl bg-cream p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-brand/15">
            <Image
              src="/logo.png"
              alt="Logo PCM Wedi"
              width={56}
              height={56}
              className="h-full w-full object-contain"
            />
          </span>
          <h1 className="mt-4 text-xl font-extrabold text-brand-deeper">
            Admin PCM Wedi
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Masuk untuk mengelola dokumentasi kegiatan
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
