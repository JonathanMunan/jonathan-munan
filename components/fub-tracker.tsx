"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

export function FubTracker() {
  const pathname = usePathname();

  // Keep the tracking widget off the digital business card page.
  if (pathname === "/card") {
    return null;
  }

  return (
    <Script id="fub-widget-tracker" strategy="afterInteractive">
      {`(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function()
{(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"),
(t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i;
e.parentNode.insertBefore(t,e);})
(window,"https://widgetbe.com/agent",document,"widgetTracker");
window.widgetTracker("create", "WT-TCIJSTPI");
window.widgetTracker("send", "pageview");`}
    </Script>
  );
}
