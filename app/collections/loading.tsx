import { Container } from "@/components/ui/Container";

function CollectionPreviewCard() {
  return (
    <div className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.05] p-3">
      <div className="aspect-[4/5] rounded-[1.45rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] animate-pulse" />
    </div>
  );
}

export default function CollectionsLoading() {
  return (
    <div className="pb-16 sm:pb-20">
      <div className="bg-noir pb-14 text-white">
        <Container className="space-y-8 py-8 sm:py-10 lg:py-12">
          <section className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-stretch">
            <div className="rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-6 shadow-luxe sm:p-8">
              <div className="h-4 w-32 rounded-full bg-white/10 animate-pulse" />
              <div className="mt-5 h-24 w-full max-w-2xl rounded-[1.4rem] bg-white/10 animate-pulse" />
              <div className="mt-5 h-24 w-full max-w-xl rounded-[1.4rem] bg-white/10 animate-pulse" />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <div className="h-12 w-48 rounded-full bg-[#b88b5a]/30 animate-pulse" />
                <div className="h-12 w-36 rounded-full bg-white/10 animate-pulse" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <CollectionPreviewCard key={index} />
              ))}
            </div>
          </section>
        </Container>
      </div>

      <Container className="-mt-6 space-y-10 pb-20 sm:space-y-14">
        {Array.from({ length: 2 }).map((_, index) => (
          <section
            key={index}
            className="space-y-8 rounded-[2.1rem] border border-ink/8 bg-white p-5 shadow-soft sm:rounded-[2.35rem] sm:p-8"
          >
            <div className="space-y-3">
              <div className="h-3 w-28 rounded-full bg-ink/10 animate-pulse" />
              <div className="h-12 w-52 rounded-[1rem] bg-ink/10 animate-pulse" />
            </div>
            <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 3 }).map((__, cardIndex) => (
                <div key={cardIndex} className="overflow-hidden rounded-[2rem] border border-ink/8 bg-white shadow-soft">
                  <div className="aspect-[4/5] bg-mist animate-pulse" />
                  <div className="space-y-4 p-4 sm:p-6">
                    <div className="h-12 rounded-[1rem] bg-ink/8 animate-pulse" />
                    <div className="h-6 w-32 rounded-full bg-ink/8 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </Container>
    </div>
  );
}
