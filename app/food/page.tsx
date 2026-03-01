import Link from "next/link";

const categories = ["Nasi Lemak", "Ikat Tepi", "Western", "Snacks", "Dessert", "Minuman"];

const restaurants = [
  {
    name: "Kak Mah Nasi Kerabu",
    tag: "Authentic Kelantanese flavours",
    rating: "4.8 ⭐",
    time: "15–20 min",
  },
  {
    name: "Abang Long Burger Bakar",
    tag: "Juicy burgers & loaded fries",
    rating: "4.6 ⭐",
    time: "20–30 min",
  },
  {
    name: "Warung Ikat Tepi",
    tag: "Teh ais, kopi O & roti bakar",
    rating: "4.9 ⭐",
    time: "10–15 min",
  },
  {
    name: "Western by The Lake",
    tag: "Pasta, chicken chop & more",
    rating: "4.7 ⭐",
    time: "25–35 min",
  },
];

export default function FoodPage() {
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
              Gerak Food
            </span>
            <h1 className="text-lg font-semibold text-slate-900">Makan-Makan</h1>
          </div>
        </header>

        {/* Categories */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">
              Apa tekak rasa hari ini?
            </h2>
            <span className="text-[11px] font-medium text-slate-400">
              Swipe kategori
            </span>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-white to-transparent" />
            <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 pt-1 scrollbar-none">
              {categories.map((category, index) => (
                <button
                  key={category}
                  type="button"
                  className={`min-w-[104px] snap-start rounded-3xl border px-4 py-2 text-xs font-semibold shadow-sm transition-all ${
                    index === 0
                      ? "border-amber-300 bg-gradient-to-b from-amber-50 to-white text-amber-900 shadow-[0_10px_28px_rgba(251,191,36,0.45)]"
                      : "border-slate-100 bg-slate-50/80 text-slate-600 hover:border-amber-200 hover:bg-white hover:text-amber-900"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Restaurants list */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">
              Dari kantin ke kampus
            </h2>
            <span className="text-[11px] font-medium text-slate-400">
              Pilih kedai kegemaran
            </span>
          </div>

          <div className="space-y-3">
            {restaurants.map((restaurant) => (
              <button
                key={restaurant.name}
                type="button"
                className="group flex w-full gap-3 rounded-3xl border border-slate-100 bg-slate-50/80 p-3.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-200 hover:bg-white hover:shadow-[0_16px_40px_rgba(15,23,42,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100"
              >
                {/* Image placeholder */}
                <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-100 via-orange-50 to-rose-100 shadow-inner">
                  <div className="absolute inset-1 rounded-2xl bg-gradient-to-br from-white/40 via-amber-50/80 to-transparent" />
                  <span className="absolute bottom-1 left-1 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-semibold text-white shadow-sm">
                    Sedap!
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {restaurant.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {restaurant.tag}
                    </p>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[11px] font-medium text-slate-600">
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        {restaurant.rating}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-slate-300" />
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">
                        {restaurant.time}
                      </span>
                    </div>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-2xl bg-slate-900 text-[12px] font-semibold text-slate-50 shadow-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      →
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

