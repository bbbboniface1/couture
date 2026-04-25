import { Container } from "@/components/ui/Container";

export default function CollectionLoading() {
  return (
    <div className="pb-16 sm:pb-20">
      <div className="bg-noir pb-16 text-white">
        <Container className="space-y-8 py-8 sm:py-10 lg:py-12">
          <div className="h-4 w-36 rounded-full bg-white/10 animate-pulse" />

          <section className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
            <div className="space-y-6 rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-6 shadow-luxe sm:p-8">
              <div className="space-y-4">
                <div className="h-4 w-24 rounded-full bg-white/10 animate-pulse" />
                <div className="h-20 w-full max-w-md rounded-[1.2rem] bg-white/10 animate-pulse" />
                <div className="h-24 w-full max-w-xl rounded-[1.2rem] bg-white/10 animate-pulse" />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4">
                    <div className="h-3 w-16 rounded-full bg-white/10 animate-pulse" />
                    <div className="mt-3 h-10 rounded-[0.9rem] bg-white/10 animate-pulse" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="h-12 w-44 rounded-full bg-white/10 animate-pulse" />
                <div className="h-12 w-40 rounded-full bg-[#b88b5a]/30 animate-pulse" />
              </div>
            </div>

            <div className="min-h-[24rem] rounded-[2.2rem] border border-white/10 bg-[linear-gradient(135deg,#181512_0%,#2a231c_100%)] animate-pulse shadow-luxe sm:min-h-[30rem]" />
          </section>
        </Container>
      </div>

      <Container className="-mt-8 space-y-6 pb-20 sm:space-y-8">
        <section className="rounded-[1.7rem] border border-ink/8 bg-white p-4 shadow-soft sm:rounded-[1.9rem] sm:p-6">
          <div className="flex flex-wrap gap-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-9 w-24 rounded-full bg-ink/8 animate-pulse" />
            ))}
          </div>
        </section>

        <section className="space-y-8 rounded-[2rem] border border-ink/8 bg-white p-5 shadow-soft sm:rounded-[2.25rem] sm:p-8">
          <div className="space-y-3">
            <div className="h-3 w-24 rounded-full bg-ink/10 animate-pulse" />
            <div className="h-12 w-52 rounded-[1rem] bg-ink/10 animate-pulse" />
          </div>
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="overflow-hidden rounded-[2rem] border border-ink/8 bg-white shadow-soft">
                <div className="aspect-[4/5] bg-mist animate-pulse" />
                <div className="space-y-4 p-4 sm:p-6">
                  <div className="h-12 rounded-[1rem] bg-ink/8 animate-pulse" />
                  <div className="h-6 w-32 rounded-full bg-ink/8 animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
