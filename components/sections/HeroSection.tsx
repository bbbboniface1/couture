import { EditorialImage } from "@/components/ui/EditorialImage";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";

const highlights = [
  {
    title: "Qualite premium",
    copy: "Selection mode et tissus a forte desirabilite, pensee comme un vrai brand DTC."
  },
  {
    title: "Paiement a la conversation",
    copy: "Le parcours s'arrete sur WhatsApp pour conserver un tunnel simple et rapide."
  },
  {
    title: "Tailles confirmees",
    copy: "La taille choisie est deja ajoutee au message pour accelerer la commande."
  },
  {
    title: "Mobile d'abord",
    copy: "CTA visibles, scroll fluide et images dominantes sur smartphone."
  }
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-noir text-white">
      <Container className="space-y-5 py-5 sm:space-y-6 sm:py-8 lg:space-y-8 lg:py-10">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-stretch">
          <div className="flex flex-col justify-between rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-5 shadow-luxe sm:rounded-[2.2rem] sm:p-8">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#d6b08a]">Nouvelle collection</p>
              <div className="space-y-4">
                <h1 className="max-w-xl font-serif text-[2.8rem] leading-[0.92] sm:text-6xl lg:text-7xl">
                  L'elegance dans chaque detail.
                </h1>
                <p className="max-w-lg text-sm leading-7 text-white/70 sm:text-base">
                  Des tissus, ensembles et accessoires presentes dans une experience premium, visuelle et convertie
                  vers WhatsApp en un seul parcours.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/collections" className="w-full sm:w-auto">
                Decouvrir la collection
              </LinkButton>
              <LinkButton href="/collections/nouveautes" variant="ghost" className="w-full sm:w-auto">
                Explorer les nouveautes
              </LinkButton>
            </div>
          </div>
          <div className="rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-3 shadow-luxe sm:rounded-[2.2rem]">
            <EditorialImage
              src="/images/hero.jpg"
              alt="Hero NovaStyle"
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="min-h-[20rem] rounded-[1.4rem] sm:min-h-[30rem] sm:rounded-[1.7rem] lg:min-h-[38rem]"
              eyebrow="Editorial fashion"
              caption="Hero visuel immersif"
              priority
              theme="dark"
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.title} className="rounded-[1.4rem] border border-white/10 bg-white/[0.05] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d6b08a]">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-white/72">{item.copy}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
