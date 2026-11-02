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
    <Script id="fub-widget-tracker" strategy="lazyOnload">
      {`(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function()
{(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"),
(t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i;
e.parentNode.insertBefore(t,e);})
(window,"https://widgetbe.com/agent",document,"widgetTracker");
window.widgetTracker("create", "WT-TCIJSTPI");
window.widgetTracker("send", "pageview");
// The widget's call/text bar is an untitled iframe; name it for screen readers.
new MutationObserver(function(_, o){
  var f=document.querySelector('iframe[name="widgetCta"]:not([title])');
  if(f){f.setAttribute("title","Call or text Jonathan");}
}).observe(document.body,{childList:true,subtree:true});`}
    </Script>
  );
}
