import { PIXEL_ID, CHECKOUT_URL } from "@/config/site";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "fbclid",
];

function buildCheckoutUrl(): string {
  if (typeof window === "undefined") return CHECKOUT_URL;
  try {
    const current = new URL(window.location.href);
    const target = new URL(CHECKOUT_URL, window.location.origin);
    UTM_KEYS.forEach((k) => {
      const v = current.searchParams.get(k);
      if (v && !target.searchParams.has(k)) target.searchParams.set(k, v);
    });
    return target.toString();
  } catch {
    return CHECKOUT_URL;
  }
}

let lastClickTs = 0;

export function goToCheckout(source: string) {
  const now = Date.now();
  // Avoid duplicate firing when a user double-clicks the same CTA.
  if (now - lastClickTs < 800) return;
  lastClickTs = now;

  try {
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "InitiateCheckout", { source });
    }
  } catch {
    // no-op
  }

  const url = buildCheckoutUrl();
  if (typeof window !== "undefined") {
    window.location.href = url;
  }
}

export const META_PIXEL_SNIPPET = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${PIXEL_ID}');
fbq('track', 'PageView');
fbq('track', 'ViewContent');`;

export const META_PIXEL_NOSCRIPT = `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1"/>`;