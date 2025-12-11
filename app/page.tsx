import Link from "next/link";
import {
  Content,
  fetchOneEntry,
  getBuilderSearchParams,
  isPreviewing,
} from "@builder.io/sdk-react-nextjs";
import { AuthPanel } from "@/components/AuthPanel";
import { builderComponents } from "../builder-registry";

const builderApiKey = process.env.BUILDER_PUBLIC_API_KEY;

export const revalidate = 15;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default async function Home({ searchParams }: PageProps) {
  const queryParams = toQueryObject(searchParams);
  const builderSearchParams = getBuilderSearchParams(queryParams);

  const builderContent = builderApiKey
    ? await fetchOneEntry({
        apiKey: builderApiKey,
        model: "page",
        userAttributes: { urlPath: "/" },
        options: {
          ...builderSearchParams,
          includeUnpublished: isPreviewing(queryParams),
        },
      })
    : null;

  if (!builderContent) {
    return <DefaultHome />;
  }

  return (
    <Content
      apiKey={builderApiKey ?? ""}
      model="page"
      content={builderContent}
      customComponents={builderComponents}
    />
  );
}

function toQueryObject(
  searchParams?: Record<string, string | string[] | undefined>
) {
  const query: Record<string, string | string[]> = {};

  Object.entries(searchParams ?? {}).forEach(([key, value]) => {
    if (value === undefined) return;
    query[key] = value;
  });

  return query;
}

function DefaultHome() {
  return (
    <main className="min-h-screen px-6 pb-20 pt-10 sm:px-10">
      <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="uppercase tracking-[0.45em] text-xs text-slate/80">
            La Wina
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-parchment">
            Couture for the modern muse.
          </h1>
          <p className="mt-3 max-w-2xl text-slate/80 text-lg">
            Placeholder copy about the brand&apos;s philosophy, craft, and
            timeless silhouettes. Speak to luxury, confidence, and effortless
            refinement.
          </p>
        </div>
        <Link
          href="/products"
          className="pill bg-champagne/90 text-deep px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] hover:bg-champagne transition shadow-lg shadow-champagne/20"
        >
          View collection
        </Link>
      </header>

      <section className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="glass card-border rounded-[28px] p-6 sm:p-10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_30%,rgba(213,184,147,0.25),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(97,120,145,0.3),transparent_35%)]" />
          <div className="relative flex flex-col gap-10">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="h-64 w-full rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
                <div className="h-full w-full bg-gradient-to-br from-parchment/40 via-champagne/35 to-slate/35" />
              </div>
              <div className="flex flex-col justify-center gap-4">
                <div className="pill bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-slate/80 border border-white/10 w-fit">
                  Debut drop
                </div>
                <h2 className="text-3xl font-semibold text-parchment">
                  Palais capsule
                </h2>
                <p className="text-slate/80">
                  Placeholder description for your hero piece—hand-finished
                  fabrics, architectural lines, and a whisper of vintage
                  romance.
                </p>
                <div className="flex gap-3">
                  <button className="pill bg-white/10 px-4 py-3 border border-white/10 text-parchment text-sm hover:bg-white/15 transition">
                    Explore details
                  </button>
                  <button className="pill px-4 py-3 border border-champagne/60 text-champagne text-sm hover:bg-champagne/10 transition">
                    Book styling
                  </button>
                </div>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {["Tailored elegance", "Heritage craft", "Evening atelier"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-white/5 border border-white/10 p-5 flex flex-col gap-3"
                  >
                    <span className="text-xs uppercase tracking-[0.26em] text-slate/70">
                      Feature
                    </span>
                    <h3 className="text-xl font-semibold text-parchment">
                      {item}
                    </h3>
                    <p className="text-sm text-slate/80">
                      Placeholder copy highlighting a brand pillar. Mention
                      materiality, silhouette, or atelier services.
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <AuthPanel />
          <div className="glass rounded-[22px] p-6 border border-white/10">
            <p className="uppercase text-xs tracking-[0.35em] text-slate/80">
              Lookbook
            </p>
            <h3 className="text-2xl font-semibold text-parchment">
              Signature edits
            </h3>
            <p className="mt-2 text-slate/80">
              Placeholder blurb about the latest collection, runway moments, or
              editorial styling notes. Invite users to discover more.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-[3/4] rounded-xl bg-white/5 border border-white/10"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14 glass rounded-[24px] p-8 border border-white/10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="uppercase text-xs tracking-[0.35em] text-slate/80">
              House services
            </p>
            <h3 className="text-2xl font-semibold text-parchment">
              Private atelier access
            </h3>
            <p className="text-slate/80">
              Placeholder for bespoke tailoring, appointments, or concierge
              fittings. Outline what clients can expect from the experience.
            </p>
          </div>
          <button className="pill px-6 py-3 bg-white/10 border border-white/10 text-parchment text-sm uppercase tracking-[0.18em] hover:bg-white/15 transition">
            Reserve a fitting
          </button>
        </div>
      </section>
    </main>
  );
}
