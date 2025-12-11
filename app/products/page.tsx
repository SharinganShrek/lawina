import Link from "next/link";

const products = [
  {
    name: "Velour Column Gown",
    price: "Placeholder price",
    detail: "Bias-cut drape, hand-finished seams, moonlight sheen.",
  },
  {
    name: "Sculpted Wool Blazer",
    price: "Placeholder price",
    detail: "Architectural shoulders, cinched waist, silk lining.",
  },
  {
    name: "Silk Organza Dress",
    price: "Placeholder price",
    detail: "Featherweight volume with couture-grade craftsmanship.",
  },
  {
    name: "Midnight Leather Tote",
    price: "Placeholder price",
    detail: "Italian calfskin, brushed metal hardware, structured body.",
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen px-6 pb-20 pt-10 sm:px-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="uppercase tracking-[0.45em] text-xs text-slate/80">
            Collection
          </p>
          <h1 className="text-4xl font-semibold text-parchment">
            La Wina Editions
          </h1>
          <p className="mt-3 max-w-2xl text-slate/80">
            Placeholder listing of signature pieces. Swap imagery, names, and
            pricing once assets are ready.
          </p>
        </div>
        <Link
          href="/"
          className="pill px-5 py-3 border border-white/10 text-parchment text-sm uppercase tracking-[0.18em] hover:bg-white/10 transition"
        >
          Back home
        </Link>
      </div>

      <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.name}
            className="glass card-border rounded-[22px] p-5 flex flex-col gap-4 border border-white/10"
          >
            <div className="aspect-[4/5] w-full rounded-xl bg-white/5 border border-white/10" />
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold text-parchment">
                  {product.name}
                </h2>
                <p className="text-slate/80 text-sm">{product.detail}</p>
              </div>
              <span className="text-sm text-champagne/90">{product.price}</span>
            </div>
            <button className="pill w-full px-4 py-3 bg-white/10 border border-white/10 text-parchment text-sm uppercase tracking-[0.16em] hover:bg-white/15 transition">
              Add to bag
            </button>
          </article>
        ))}
      </section>

      <section className="mt-12 glass rounded-[22px] p-6 border border-white/10">
        <div className="flex flex-col gap-3">
          <p className="uppercase text-xs tracking-[0.35em] text-slate/80">
            Styling note
          </p>
          <h3 className="text-2xl font-semibold text-parchment">
            Curate your look
          </h3>
          <p className="text-slate/80">
            Placeholder for editorial guidance. Share pairing suggestions,
            fabrication notes, or a short story about the collection.
          </p>
        </div>
      </section>
    </main>
  );
}


