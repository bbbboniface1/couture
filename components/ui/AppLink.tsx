"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef, MouseEvent, ReactNode } from "react";

import { useNavigationFeedback } from "@/components/ui/NavigationFeedback";

type AppLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  prefetch?: boolean;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "children" | "className" | "prefetch">;

export function AppLink({
  href,
  children,
  className,
  prefetch = true,
  onClick,
  ...props
}: AppLinkProps) {
  const { startNavigation } = useNavigationFeedback();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      !event.defaultPrevented &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey &&
      !props.target
    ) {
      startNavigation();
    }

    onClick?.(event);
  };

  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Link>
  );
}
