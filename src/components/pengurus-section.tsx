// Susunan Pengurus (publik): Ketua, Sekretaris, Bendahara + pengurus lainnya.
// Mendukung struktur jabatan yang lebih kaya (Ketua 1/2, Wk Ketua, Seksi, Pembina).

const JABATAN_LABEL: Record<string, string> = {
  ketua: "Ketua",
  sekretaris: "Sekretaris",
  bendahara: "Bendahara",
  anggota: "Anggota",
};

export type PengurusItem = {
  id: number;
  nama: string;
  jabatan: string;
};

type Role = "ketua" | "sekretaris" | "bendahara" | "lainnya";

function roleOf(jabatan: string): Role {
  const j = jabatan.toLowerCase();
  if (/wakil|wk ketua|wkl/.test(j)) return "lainnya";
  if (j.startsWith("ketua")) return "ketua";
  if (j.startsWith("sekretaris")) return "sekretaris";
  if (j.startsWith("bendahara")) return "bendahara";
  return "lainnya";
}

function UserIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mx-auto h-8 w-8 text-brand"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-3.9 3.6-6 8-6s8 2.1 8 6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function PengurusSection({ pengurus }: { pengurus: PengurusItem[] }) {
  const inti = (["ketua", "sekretaris", "bendahara"] as const)
    .map((role) => pengurus.find((p) => roleOf(p.jabatan) === role))
    .filter((p): p is PengurusItem => Boolean(p));
  const intiIds = new Set(inti.map((p) => p.id));
  const lainnya = pengurus.filter((p) => !intiIds.has(p.id));

  return (
    <div>
      <h2 className="text-lg font-bold text-brand-deeper">Susunan Pengurus</h2>
      {pengurus.length === 0 ? (
        <p className="mt-3 text-sm text-zinc-500">
          Belum ada susunan pengurus yang dipublikasikan.
        </p>
      ) : (
        <>
          {inti.length > 0 && (
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {inti.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl border border-brand-mint bg-white p-5 text-center shadow-sm"
                >
                  <UserIcon />
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-brand">
                    {JABATAN_LABEL[p.jabatan] ?? p.jabatan}
                  </p>
                  <p className="mt-1 font-bold text-brand-deeper">{p.nama}</p>
                </div>
              ))}
            </div>
          )}
          {lainnya.length > 0 && (
            <div className="mt-4 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                Pengurus Lainnya
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {lainnya.map((p) => (
                  <li
                    key={p.id}
                    className="flex gap-3 text-sm leading-relaxed text-zinc-700"
                  >
                    <CheckIcon />
                    <span>
                      <span className="mr-1.5 inline-flex rounded-full bg-brand-mist px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand">
                        {JABATAN_LABEL[p.jabatan] ?? p.jabatan}
                      </span>
                      {p.nama}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}
