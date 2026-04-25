import { AppLink } from "@/components/ui/AppLink";
import { Container } from "@/components/ui/Container";
import { NovaLogo } from "@/components/ui/NovaLogo";
import { footerNavigation } from "@/lib/navigation";
import { WHATSAPP_DISPLAY_NUMBER, WHATSAPP_NUMBER } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-noir text-white">
      <Container className="grid gap-6 py-10 sm:gap-8 md:grid-cols-[1.25fr_0.75fr] md:py-16">
        <div className="space-y-5 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          <NovaLogo inverted />
          <h3 className="max-w-xl font-serif text-3xl leading-tight sm:text-4xl">
            Commandez facilement sur WhatsApp.
          </h3>
          <p className="max-w-lg text-sm leading-7 text-white/72">
            Choisissez votre article, selectionnez votre taille et envoyez votre demande en quelques instants.
          </p>
        </div>
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:grid-cols-2 sm:p-8">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.28em] text-white/50">Navigation</p>
            <div className="flex flex-col gap-3 text-sm text-white/78">
              {footerNavigation.map((item) => (
                <AppLink key={item.href} href={item.href} className="transition hover:text-white">
                  {item.label}
                </AppLink>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.28em] text-white/50">Contact</p>
            <div className="space-y-3 text-sm text-white/78">
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="block hover:text-white">
                WhatsApp : {WHATSAPP_DISPLAY_NUMBER}
              </a>
              <p>Disponible pour vos commandes.</p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
