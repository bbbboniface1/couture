import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-6 py-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald">IFFA COUTURE</p>
      <h1 className="font-serif text-5xl text-ink sm:text-6xl">Page introuvable</h1>
      <p className="max-w-xl text-sm leading-7 text-ink/70 sm:text-base">
        Cette page n'est pas disponible. Reprenez votre parcours depuis les collections.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <LinkButton href="/collections">Voir les collections</LinkButton>
        <LinkButton href="/" variant="secondary">
          Retour accueil
        </LinkButton>
      </div>
    </Container>
  );
}
