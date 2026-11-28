import { formatTanggal } from "@/lib/format";

export type ProgramItem = {
  id: number;
  judul: string;
  deskripsi: string;
  tahun: string;
  terealisasi: number;
  tanggal_pelaksanaan: string;
};

function CeklisBox({ done }: { done: boolean }) {
  return (
    <span
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${
        done ? "border-emerald-500 bg-emerald-500" : "border-zinc-300 bg-white"
      }`}
    >
      {done && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-3.5"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      )}
    </span>
  );
}

export default function ProgramKerjaSection({ programs }: { programs: ProgramItem[] }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-brand-deeper">Program Kerja</h2>
      {programs.length === 0 ? (
        <p className="mt-3 text-sm text-zinc-500">
          Belum ada program kerja yang dipublikasikan.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {programs.map((p) => {
            const tgl = formatTanggal(p.tanggal_pelaksanaan);
            const done = !!p.terealisasi;
            return (
              <div
                key={p.id}
                className="flex gap-3 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm"
              >
                <CeklisBox done={done} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-brand-deeper">{p.judul}</h3>
                    {p.tahun && (
                      <span className="text-xs font-semibold text-zinc-400">
                        {p.tahun}
                      </span>
                    )}
                  </div>
                  {p.deskripsi && (
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {p.deskripsi}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        done ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {done ? "Terealisasi" : "Belum terealisasi"}
                    </span>
                    {tgl && (
                      <span className="inline-flex items-center gap-1 font-semibold text-zinc-500">
                        <span aria-hidden>📅</span> {tgl}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
