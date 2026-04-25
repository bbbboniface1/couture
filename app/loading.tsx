import { Container } from "@/components/ui/Container";

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-3">
      <div className="aspect-[4/5] rounded-[1.35rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] animate-pulse" />
      <div className="space-y-3 p-3">
        <div className="h-4 w-24 rounded-full bg-white/10 animate-pulse" />
        <div className="h-8 w-3/4 rounded-full bg-white/10 animate-pulse" />
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <div className="min-h-[70vh] bg-noir text-white">
      <Container className="space-y-8 py-8 sm:py-10 lg:py-12">
        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="space-y-5 rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-6 shadow-luxe sm:p-8">
            <div className="h-4 w-32 rounded-full bg-white/10 animate-pulse" />
            <div className="h-16 w-full max-w-xl rounded-[1.2rem] bg-white/10 animate-pulse" />
            <div className="h-24 w-full max-w-2xl rounded-[1.2rem] bg-white/10 animate-pulse" />
            <div className="flex gap-3">
              <div className="h-12 w-40 rounded-full bg-[#b88b5a]/30 animate-pulse" />
              <div className="h-12 w-36 rounded-full bg-white/10 animate-pulse" />
            </div>
          </div>
          <div className="min-h-[22rem] rounded-[2.2rem] border border-white/10 bg-[linear-gradient(135deg,#181512_0%,#2a231c_100%)] animate-pulse shadow-luxe sm:min-h-[28rem]" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </Container>
    </div>
  );
}
