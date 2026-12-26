"use client";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Script from "next/script";
import { CONSENT_KEY, GTM_ID, hasConsent, track } from "@/lib/analytics";

type Choice = "granted" | "denied" | "unset" | "server";
const OPEN_EVENT = "open-analytics-settings";
const CHANGE_EVENT = "analytics-consent-change";

const subscribe = (cb: () => void) => {
  window.addEventListener(CHANGE_EVENT, cb); window.addEventListener("storage", cb);
  return () => { window.removeEventListener(CHANGE_EVENT, cb); window.removeEventListener("storage", cb); };
};
const read = (): Choice => { try { return (localStorage.getItem(CONSENT_KEY) as Choice | null) ?? "unset"; } catch { return "unset"; } };

// Loads Google Tag Manager only after the visitor accepts. Declining (or ignoring the banner) loads nothing.
export function Analytics() {
  const choice = useSyncExternalStore(subscribe, read, () => "server" as Choice);
  const [reopened, setReopened] = useState(false);
  const asking = choice === "unset" || reopened;

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  const decide = useCallback((next: "granted" | "denied") => {
    const was = hasConsent();
    try { localStorage.setItem(CONSENT_KEY, next); } catch {}
    if (was && next === "denied") {
      // Withdraw: remove Google Analytics cookies and reload so the scripts stop.
      document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n.startsWith("_ga")).forEach((n) => {
        const host = location.hostname.split(".");
        for (let i = 0; i < host.length - 1; i++) document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${host.slice(i).join(".")}`;
        document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
      });
      location.reload();
      return;
    }
    setReopened(false); window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  // Click events for GTM: resume downloads, the email button, outbound profile links.
  useEffect(() => {
    if (choice !== "granted") return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.href;
      if (/\.pdf($|\?)/i.test(href)) track("resume_download", { link_url: href });
      else if (href.startsWith("https://mail.google.com/")) track("contact_email");
      else if (a.host !== location.host) track("outbound_click", { link_domain: a.hostname, link_url: href });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [choice]);

  return (
    <>
      {choice === "granted" && (
        <Script id="gtm" strategy="afterInteractive">{`
          window.dataLayer=window.dataLayer||[];
          window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
          var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
          document.head.appendChild(s);
        `}</Script>
      )}
      {asking && (
        <div role="dialog" aria-labelledby="consent-title" className="fixed inset-x-4 bottom-20 z-[60] rounded-2xl border hair bg-surface p-5 shadow-none sm:left-auto sm:right-6 sm:max-w-sm">
          <p id="consent-title" className="font-medium">Count visits and clicks?</p>
          <p className="mt-2 text-sm text-muted">With your OK, this site uses Google Analytics through Google Tag Manager to count page views and clicks on the resume, email and profile links. It sets cookies. Nothing loads if you decline.</p>
          <div className="mt-4 flex gap-2">
            <button onClick={() => decide("granted")} className="rounded-full border hair px-5 py-2 text-sm transition-colors hover:border-accent hover:text-accent">Accept</button>
            <button onClick={() => decide("denied")} className="rounded-full border hair px-5 py-2 text-sm transition-colors hover:border-accent hover:text-accent">Decline</button>
          </div>
        </div>
      )}
    </>
  );
}

export function AnalyticsSettingsButton() {
  return <button onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className="underline-offset-4 hover:text-accent hover:underline">Analytics settings</button>;
}
