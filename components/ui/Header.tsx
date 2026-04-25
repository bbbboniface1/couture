import { AppLink } from "@/components/ui/AppLink";
import { CartNavLink } from "@/components/ui/CartNavLink";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { MobileSidebar } from "@/components/ui/MobileSidebar";
import { NovaLogo } from "@/components/ui/NovaLogo";
import { primaryNavigation } from "@/lib/navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-noir/94 text-white backdrop-blur-xl">
      <Container className="py-0">
        <div className="flex min-h-[4.25rem] items-center gap-4">
          <div className="shrink-0">
            <NovaLogo compact />
          </div>

          <div className="ml-auto md:hidden">
            <MobileSidebar />
          </div>

          <div className="ml-auto hidden flex-1 items-center justify-end gap-6 md:flex">
            {primaryNavigation.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/68 transition hover:text-white"
              >
                {item.label}
              </AppLink>
            ))}
            <CartNavLink />
            <LinkButton href="/collections/nouveautes" className="px-4 py-2.5 text-[11px]">
              Nouveautes
            </LinkButton>
          </div>
        </div>
      </Container>
    </header>
  );
}
