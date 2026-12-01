"use client";

import { useEffect } from "react";
import Script from "next/script";
import { site } from "@/lib/site";
import { useConsent } from "./ConsentProvider";

/** Google Analytics 4 — loaded ONLY after the visitor accepts analytics cookies. Needs NEXT_PUBLIC_GA_ID. */
export function Analytics() {
  const { choices } = useConsent();
  const id = site.gaId;

  useEffect(() => {
    if (!id) return;
    (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = !choices.analytics;
    if (!choices.analytics) {
      // Remove GA cookies if consent is withdrawn
      document.cookie.split(";").forEach((c) => {
        const name = c.split("=")[0].trim();
        if (name === "_ga" || name.startsWith("_ga_")) {
          document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${location.hostname}`;
          document.cookie = `${name}=; Max-Age=0; Path=/`;
        }
      });
    }
  }, [choices.analytics, id]);

  if (!id || !choices.analytics) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${id}', { anonymize_ip: true });
      `}</Script>
    </>
  );
}
