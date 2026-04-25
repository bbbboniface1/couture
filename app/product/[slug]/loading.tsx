import { Container } from "@/components/ui/Container";

export default function ProductLoading() {
  return (
    <div className="pb-28 sm:pb-32 lg:pb-20">
      <div className="bg-noir pb-16 text-white">
        <Container className="space-y-8 py-8 sm:py-10 lg:py-12">
          <div className="h-4 w-56 rounded-full bg-white/10 animate-pulse" />

          <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="rounded-[2.2rem] border border-white/10 bg-white/[0.04] p-3 shadow-luxe sm:p-4">
              <div className="grid gap-3 sm:gap-4 lg:grid-cols-[1.08fr_0.92fr]">
                <div className="min-h-[22rem] rounded-[1.6rem] bg-[linear-gradient(135deg,#181512_0%,#2a231c_100%)] animate-pulse sm:min-h-[28rem] sm:rounded-[2rem]" />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {Array.from({ length: 2 }).map((_, index) => (
                    <div
                      key={index}
                      className="min-h-[10.5rem] rounded-[1.4rem] bg-[linear-gradient(135deg,#181512_0%,#2a231c_100%)] animate-pulse sm:min-h-[13rem] sm:rounded-[2rem]"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8 rounded-[1.8rem] border border-[#e6dac8] bg-white p-5 shadow-soft sm:rounded-[2rem] sm:p-8">
              <div className="space-y-4">
                <div className="flex gap-3">
                  {Array.from({ length: 2 }).map((_, index) => (
                    <div key={index} className="h-8 w-24 rounded-full bg-paper animate-pulse" />
                  ))}
                </div>
                <div className="space-y-3">
                  <div className="h-16 rounded-[1.2rem] bg-ink/8 animate-pulse" />
                  <div className="h-10 w-40 rounded-[1rem] bg-ink/8 animate-pulse" />
                </div>
                <div className="h-24 rounded-[1.2rem] bg-ink/8 animate-pulse" />
                <div className="rounded-[1.35rem] border border-[#efe3d4] bg-paper p-4 sm:rounded-[1.5rem]">
                  <div className="h-3 w-28 rounded-full bg-ink/8 animate-pulse" />
                  <div className="mt-3 h-10 rounded-[1rem] bg-ink/8 animate-pulse" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="h-12 rounded-full bg-paper animate-pulse" />
                ))}
              </div>

              <div className="space-y-3">
                <div className="h-12 w-full rounded-full bg-[#25d366]/80 animate-pulse" />
                <div className="h-4 w-4/5 rounded-full bg-ink/8 animate-pulse" />
              </div>
            </div>
          </section>
        </Container>
      </div>

      <Container className="-mt-8 space-y-8 pb-20 sm:space-y-10">
        <section className="rounded-[1.8rem] border border-ink/8 bg-white p-5 shadow-soft sm:rounded-[2rem] sm:p-8">
          <div className="space-y-3">
            <div className="h-3 w-32 rounded-full bg-ink/10 animate-pulse" />
            <div className="h-16 w-full max-w-2xl rounded-[1rem] bg-ink/10 animate-pulse" />
            <div className="h-10 w-full max-w-xl rounded-[1rem] bg-ink/10 animate-pulse" />
          </div>
        </section>
      </Container>
    </div>
  );
}
