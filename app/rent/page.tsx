import Link from "next/link";

const cars = [
  {
    name: "Perodua Axia",
    priceHour: "RM8/jam",
    priceDay: "RM70/hari",
  },
  {
    name: "Perodua Myvi",
    priceHour: "RM12/jam",
    priceDay: "RM100/hari",
  },
  {
    name: "Proton Saga",
    priceHour: "RM10/jam",
    priceDay: "RM90/hari",
  },
];

export default function RentPage() {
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
              Gerak Rent
            </span>
            <h1 className="text-lg font-semibold text-slate-900">
              Sewa Kereta Pelajar
            </h1>
          </div>
        </header>

        {/* Filters */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">
              Tetapan sewaan kereta
            </h2>
            <span className="text-[11px] font-medium text-slate-400">
              Untuk perjalanan yang tenang
            </span>
          </div>

          <div className="flex flex-col gap-3 rounded-3xl border border-slate-100 bg-slate-50/80 p-3 shadow-sm">
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-medium text-slate-500">
                Transmission
              </span>
              <div className="inline-flex w-full items-center justify-between gap-2 rounded-2xl bg-white/80 p-1">
                <button
                  type="button"
                  className="flex-1 rounded-2xl bg-slate-900 px-3 py-2 text-center text-[11px] font-semibold text-slate-50 shadow-sm"
                >
                  Auto
                </button>
                <button
                  type="button"
                  className="flex-1 rounded-2xl px-3 py-2 text-center text-[11px] font-medium text-slate-500 hover:bg-slate-100"
                >
                  Manual
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-medium text-slate-500">
                Fuel Type
              </span>
              <div className="inline-flex w-full items-center justify-between gap-2 rounded-2xl bg-white/80 p-1">
                <button
                  type="button"
                  className="flex-1 rounded-2xl bg-slate-900 px-3 py-2 text-center text-[11px] font-semibold text-slate-50 shadow-sm"
                >
                  Petrol
                </button>
                <button
                  type="button"
                  className="flex-1 rounded-2xl px-3 py-2 text-center text-[11px] font-medium text-slate-500 hover:bg-slate-100"
                >
                  Diesel
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Car list */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">
              Kereta mesra pelajar
            </h2>
            <span className="text-[11px] font-medium text-slate-400">
              Harga bajet, gerak selesa
            </span>
          </div>

          <div className="space-y-3">
            {cars.map((car) => (
              <article
                key={car.name}
                className="flex w-full flex-col gap-3 rounded-3xl border border-slate-100 bg-slate-50/80 p-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-200 hover:bg-white hover:shadow-[0_16px_40px_rgba(15,23,42,0.14)]"
              >
                <div className="flex items-start gap-3">
                  {/* Simple car silhouette / placeholder */}
                  <div className="relative mt-0.5 h-14 w-20 flex-shrink-0 overflow-hidden rounded-2xl border border-slate-100 bg-gradient-to-br from-sky-900 via-sky-700 to-slate-900 shadow-inner">
                    <div className="absolute inset-1 rounded-2xl bg-gradient-to-br from-white/20 via-sky-500/10 to-transparent" />
                    <span className="absolute bottom-1 left-1 rounded-full bg-slate-900/80 px-2 py-0.5 text-[9px] font-semibold text-slate-50 shadow-sm">
                      Gerak Rent
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {car.name}
                      </h3>
                      <div className="flex flex-col items-end text-right text-[11px] text-slate-600">
                        <span className="font-semibold text-slate-900">
                          {car.priceHour}
                        </span>
                        <span className="text-[10px] text-slate-500">
                          atau {car.priceDay}
                        </span>
                      </div>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        5 Seats
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                        Automatic
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                        Petrol Full
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <p className="text-[11px] text-slate-500">
                    Sesuai untuk pelajar yang ingin bergerak ke kampus, masjid
                    atau balik kampung dengan lebih jimat.
                  </p>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-3xl bg-slate-900 px-4 py-2 text-[11px] font-semibold text-slate-50 shadow-[0_12px_30px_rgba(15,23,42,0.55)] transition hover:bg-slate-800"
                  >
                    Pilih Kereta
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

