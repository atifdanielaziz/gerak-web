import Link from "next/link";

const prayerTimes = [
  { name: "Subuh", time: "05:12" },
  { name: "Dzuhur", time: "12:18" },
  { name: "Ashar", time: "15:32" },
  { name: "Maghrib", time: "18:05" },
  { name: "Isya", time: "19:20" },
];

const services = [
  {
    key: "food",
    title: "Gerak Food",
    description: "Pesan makanan halal favoritmu dari kantin hingga resto sekitar.",
    accent: "bg-emerald-500/10 text-emerald-700",
    badge: "Makan dulu sebelum belajar",
  },
  {
    key: "ride",
    title: "Gerak Ride",
    description: "Antar-jemput nyaman ke kampus, masjid, dan aktivitas harianmu.",
    accent: "bg-sky-500/10 text-sky-700",
    badge: "Naik, sampai, insyaAllah tepat waktu",
  },
  {
    key: "rent",
    title: "Gerak Rent",
    description: "Sewa kendaraan atau alat untuk kebutuhan harian dan kegiatan kampus.",
    accent: "bg-amber-500/10 text-amber-700",
    badge: "Barang siap pakai, tanpa ribet",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 px-4 py-6 font-sans text-slate-900">
      <main className="mx-auto flex w-full max-w-md flex-col gap-6 rounded-3xl bg-white/90 p-5 shadow-[0_24px_60px_rgba(15,23,42,0.18)] backdrop-blur-md sm:max-w-lg sm:p-7">
        {/* Header */}
        <header className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              <span className="bg-gradient-to-r from-sky-800 to-blue-900 bg-clip-text text-transparent">
                Gerak
              </span>
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Selamat Datang, Pelajar!
            </p>
          </div>
          <div className="flex flex-col items-end text-right">
            <span className="text-xs font-semibold uppercase tracking-wide text-sky-700">
              Go Solat Mode
            </span>
            <span className="mt-1 rounded-full bg-sky-50 px-3 py-1 text-[11px] font-medium text-sky-700 shadow-sm">
              Ingatkan aku untuk solat
            </span>
          </div>
        </header>

        {/* Prayer Times */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <h2 className="text-sm font-semibold text-slate-800">
                Waktu Solat Hari Ini
              </h2>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                Auto refresh
              </span>
            </div>
            <button className="text-xs font-medium text-sky-700 underline-offset-2 hover:underline">
              Lihat semua
            </button>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-white to-transparent" />

            <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 pt-1 scrollbar-none">
              {prayerTimes.map((item, index) => (
                <div
                  key={item.name}
                  className={`relative flex min-w-[104px] snap-start flex-col rounded-2xl border border-slate-100 bg-slate-50/80 px-4 py-3 shadow-sm ${
                    index === 1
                      ? "border-sky-500/30 bg-gradient-to-b from-sky-50 to-white shadow-[0_14px_35px_rgba(56,189,248,0.35)]"
                      : ""
                  }`}
                >
                  {index === 1 && (
                    <span className="absolute -top-2 left-3 rounded-full bg-sky-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white shadow-sm">
                      Solat seterusnya
                    </span>
                  )}
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {item.name}
                  </span>
                  <span className="mt-1 text-lg font-semibold text-slate-900">
                    {item.time}
                  </span>
                  <span className="mt-1 text-[11px] text-slate-400">
                    Tap untuk detail
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">
              Layanan Gerak
            </h2>
            <span className="text-[11px] font-medium text-slate-400">
              Pilih servis yang kamu perlukan
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {services.map((service) => {
              const content = (
                <>
                  <div className="flex items-center justify-between w-full gap-2">
                    <div
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wide ${service.accent}`}
                    >
                      {service.title}
                    </div>
                    <span className="rounded-full bg-slate-900/90 px-2 py-1 text-[10px] font-medium text-slate-50 opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                      Mulakan
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-500">
                    {service.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between w-full">
                    <span className="text-[11px] font-medium text-slate-400">
                      {service.badge}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-slate-900 text-slate-50 shadow-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      →
                    </span>
                  </div>
                </>
              );

              if (service.key === "ride") {
                return (
                  <Link
                    key={service.key}
                    href="/ride"
                    className="group flex flex-col items-start justify-between rounded-3xl border border-slate-100 bg-slate-50/80 p-4 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-sky-200 hover:bg-white hover:shadow-[0_16px_40px_rgba(15,23,42,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100"
                  >
                    {content}
                  </Link>
                );
              }

              if (service.key === "food") {
                return (
                  <Link
                    key={service.key}
                    href="/food"
                    className="group flex flex-col items-start justify-between rounded-3xl border border-slate-100 bg-slate-50/80 p-4 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-sky-200 hover:bg-white hover:shadow-[0_16px_40px_rgba(15,23,42,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100"
                  >
                    {content}
                  </Link>
                );
              }

              if (service.key === "rent") {
                return (
                  <Link
                    key={service.key}
                    href="/rent"
                    className="group flex flex-col items-start justify-between rounded-3xl border border-slate-100 bg-slate-50/80 p-4 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-sky-200 hover:bg-white hover:shadow-[0_16px_40px_rgba(15,23,42,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100"
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  key={service.key}
                  type="button"
                  className="group flex flex-col items-start justify-between rounded-3xl border border-slate-100 bg-slate-50/80 p-4 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-sky-200 hover:bg-white hover:shadow-[0_16px_40px_rgba(15,23,42,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100"
                >
                  {content}
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom hint */}
        <footer className="mt-1 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
          <span>Dashboard Gerak direka untuk pelajar yang jaga solat.</span>
          <span className="hidden text-[10px] font-medium text-slate-400 sm:inline">
            Versi awal · Lebih banyak ciri akan datang
          </span>
        </footer>
      </main>
    </div>
  );
}
