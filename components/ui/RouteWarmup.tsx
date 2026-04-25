"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { warmedRoutes } from "@/lib/navigation";

type NetworkInformationLike = {
  saveData?: boolean;
  effectiveType?: string;
};

export function RouteWarmup() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const win = globalThis as typeof globalThis & {
      requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    const nav = globalThis.navigator as Navigator & {
      connection?: NetworkInformationLike;
      mozConnection?: NetworkInformationLike;
      webkitConnection?: NetworkInformationLike;
      deviceMemory?: number;
    };

    const connection = nav.connection ?? nav.mozConnection ?? nav.webkitConnection;
    const prefersDataSaving = connection?.saveData;
    const effectiveType = connection?.effectiveType ?? "";
    const isConstrainedNetwork = /(^|-)2g|3g/.test(effectiveType);
    const isCompactViewport = globalThis.matchMedia?.("(max-width: 767px)").matches ?? false;
    const isLowMemoryDevice = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;

    if (prefersDataSaving || isConstrainedNetwork) {
      return;
    }

    const candidateRoutes = warmedRoutes.filter((route) => Boolean(route) && route !== pathname);
    const routesToWarm = isCompactViewport || isLowMemoryDevice ? candidateRoutes.slice(0, 2) : candidateRoutes;

    const timeoutIds: Array<ReturnType<typeof setTimeout>> = [];

    const warm = () => {
      routesToWarm.forEach((route, index) => {
        const timeoutId = globalThis.setTimeout(() => {
          router.prefetch(route);
        }, index * 220);

        timeoutIds.push(timeoutId);
      });
    };

    let idleId: number | null = null;

    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(warm, { timeout: 2200 });

      return () => {
        if (idleId !== null) {
          win.cancelIdleCallback?.(idleId);
        }

        timeoutIds.forEach((timeoutId) => {
          globalThis.clearTimeout(timeoutId);
        });
      };
    }

    const fallbackTimeout = globalThis.setTimeout(warm, 1600);

    return () => {
      globalThis.clearTimeout(fallbackTimeout);
      timeoutIds.forEach((timeoutId) => {
        globalThis.clearTimeout(timeoutId);
      });
    };
  }, [pathname, router]);

  return null;
}
