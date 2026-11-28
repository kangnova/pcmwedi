import { NextResponse } from "next/server";
import { getUser, canManageLautmu } from "@/lib/auth";
import {
  createPermohonan,
  listPermohonan,
  deletePermohonan,
  updatePermohonan,
} from "@/lib/db";

async function requireAdmin() {
  const user = await getUser();
  return canManageLautmu(user) ? user : null;
}

// Publik: pemohon mengirim permohonan (tanpa login).
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ ok: false, error: "Data tidak valid." }, { status: 400 });
  }
  const required = [
    "nama_pemesan",
    "no_hp",
    "layanan",
    "nama_pasien",
    "alamat",
    "infeksius",
    "penyakit",
    "kondisi",
    "status_pengajuan",
    "hari",
    "tanggal",
    "lokasi_jemput",
    "tujuan",
    "antar_jemput",
    "waktu_jemput",
  ] as const;
  for (const k of required) {
    if (typeof body[k] !== "string" || !body[k].trim()) {
      return NextResponse.json(
        { ok: false, error: `Field "${k}" wajib diisi.` },
        { status: 400 },
      );
    }
  }
  const row = createPermohonan({
    nama_pemesan: body.nama_pemesan.trim(),
    no_hp: body.no_hp.trim(),
    layanan: body.layanan.trim(),
    nama_pasien: body.nama_pasien.trim(),
    alamat: body.alamat.trim(),
    infeksius: body.infeksius.trim(),
    penyakit: body.penyakit.trim(),
    kondisi: body.kondisi.trim(),
    status_pengajuan: body.status_pengajuan.trim(),
    hari: body.hari.trim(),
    tanggal: body.tanggal.trim(),
    lokasi_jemput: body.lokasi_jemput.trim(),
    koordinat_jemput: (body.koordinat_jemput ?? "").trim(),
    tujuan: body.tujuan.trim(),
    koordinat_tujuan: (body.koordinat_tujuan ?? "").trim(),
    jarak_km: (body.jarak_km ?? "").trim(),
    antar_jemput: body.antar_jemput.trim(),
    waktu_jemput: body.waktu_jemput.trim(),
    waktu_pulang: (body.waktu_pulang ?? "").trim(),
    donasi: (body.donasi ?? "").trim(),
    catatan: (body.catatan ?? "").trim(),
  });
  return NextResponse.json({ ok: true, id: row.id });
}

// Admin: daftar permohonan.
export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ ok: true, data: listPermohonan() });
}

// Admin: hapus permohonan.
export async function DELETE(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!id) return NextResponse.json({ ok: true });
  deletePermohonan(id);
  return NextResponse.json({ ok: true });
}

// Admin: setujui / tolak / edit / jadwalkan / ubah status operasional.
const UPDATABLE = [
  "nama_pemesan", "no_hp", "layanan", "nama_pasien", "alamat", "infeksius",
  "penyakit", "kondisi", "status_pengajuan", "hari", "tanggal", "lokasi_jemput",
  "koordinat_jemput", "tujuan", "koordinat_tujuan", "jarak_km", "antar_jemput",
  "waktu_jemput", "waktu_pulang", "donasi", "catatan", "status", "sopir",
  "sopir_no", "jadwal_tanggal", "jadwal_waktu", "status_jadwal", "keterangan",
] as const;

export async function PUT(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const id = Number(body?.id);
  if (!body || typeof body !== "object" || !id) {
    return NextResponse.json({ ok: false, error: "Data tidak valid." }, { status: 400 });
  }

  const patch: Record<string, string> = {};
  for (const k of UPDATABLE) {
    if (typeof (body as Record<string, unknown>)[k] === "string") {
      patch[k] = ((body as Record<string, unknown>)[k] as string).trim();
    }
  }
  if (!Object.keys(patch).length) {
    return NextResponse.json({ ok: false, error: "Tidak ada perubahan." }, { status: 400 });
  }
  if (patch.status && !["pending", "disetujui", "ditolak"].includes(patch.status)) {
    return NextResponse.json({ ok: false, error: "Status persetujuan tidak valid." }, { status: 400 });
  }
  if (patch.status_jadwal && !["", "upcoming", "selesai", "batal"].includes(patch.status_jadwal)) {
    return NextResponse.json({ ok: false, error: "Status jadwal tidak valid." }, { status: 400 });
  }
  const row = updatePermohonan(id, patch);
  if (!row) {
    return NextResponse.json({ ok: false, error: "Permohonan tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, data: row });
}
