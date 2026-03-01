import Link from "next/link";

const vehicles = [
  {
    key: "motor",
    icon: "🛵",
    name: "Gerak Motor",
    tag: "Paling Laju",
    price: "RM3.00",
    description: "Pilihan ringkas untuk seorang pelajar dengan bag ringan.",
  },
  {
    key: "car",
    icon: "🚗",
    name: "Gerak Car",
    tag: "Standard",
    price: "RM7.00",
    description: "Selesa untuk 1–3 pelajar dengan beg dan laptop.",
  },
  {
    key: "xl",
    icon: "🚐",
    name: "Gerak XL",
    tag: "Group",
    price: "RM12.00",
    description: "Sesuai untuk kumpulan kecil ke kampus atau masjid.",
  },
];

export default function RideBookingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 px-4 py-6 font-sans text-slate-900">
      <main className="mx-auto flex w-full max-w-md flex-col gap-6 rounded-3xl bg-white/90 p-5 shadow-[0_24px_60px_rgba(15,23,42,0.18)] backdrop-blur-md sm:max-w-lg sm:p-7">
        {/* Header */}
        <header className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 shadow-sm transition hover:-translate-x-0.5 hover:bg-slate-100 hover:shadow-md"
          >
            ←
          </Link>
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Jom Gerak
            </span>
            <h1 className="text-lg font-semibold text-slate-900">
              Tempah Pemandu
            </h1>
          </div>
        </header>

        {/* Inputs */}
        <section className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="pickup"
              className="text-xs font-medium text-slate-600"
            >
              Lokasi Jemputan
            </label>
            <input
              id="pickup"
              placeholder="Contoh: Kolej Kediaman, Blok B"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none ring-0 transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="destination"
              className="text-xs font-medium text-slate-600"
            >
              Destinasi
            </label>
            <input
              id="destination"
              placeholder="Contoh: Masjid Kampus, Fakulti Kejuruteraan"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none ring-0 transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100"
            />
          </div>
        </section>

        {/* Vehicle options */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">
              Pilih jenis kenderaan
            </h2>
            <span className="text-[11px] font-medium text-slate-400">
              Harga indikatif · Mengikut jarak
            </span>
          </div>

          <div className="space-y-3">
            {vehicles.map((vehicle) => (
              <button
                key={vehicle.key}
                type="button"
                className="group flex w-full items-center gap-3 rounded-3xl border border-slate-100 bg-slate-50/80 px-4 py-3.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-200 hover:bg-white hover:shadow-[0_16px_40px_rgba(15,23,42,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-lg">
                  <span className="text-base">{vehicle.icon}</span>
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {vehicle.name}
                      </span>
                      <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-700">
                        {vehicle.tag}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">
                      {vehicle.price}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                    {vehicle.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Bottom action */}
        <div className="pt-1">
          <button
            type="button"
            className="flex w-full items-center justify-center rounded-3xl bg-sky-900 px-4 py-3.5 text-sm font-semibold text-slate-50 shadow-[0_18px_40px_rgba(15,23,42,0.5)] transition hover:bg-sky-800 active:translate-y-0.5 active:shadow-[0_10px_26px_rgba(15,23,42,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100"
          >
            Cari Pemandu
          </button>
          <p className="mt-2 text-center text-[11px] text-slate-400">
            Pastikan lokasi jemputan dan destinasi tepat untuk kiraan tambang
            yang lebih tepat.
          </p>
        </div>
      </main>
    </div>
  );
}

