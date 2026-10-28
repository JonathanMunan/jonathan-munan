import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms and SMS Policy",
  description:
    "Text message terms and website terms of use for jonathanmunan.com, operated by Mugano Ventures Inc.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms"
      title="Terms and SMS Policy"
      description="How text messages from me work, and the terms for using this website."
      updated="October 15, 2026"
      sections={[
        {
          heading: "SMS program",
          body: (
            <p>
              Text messages are sent by Mugano Ventures Inc. on behalf of
              Jonathan Munan, Realtor with CIR Realty. Messages relate to your
              inquiry and real estate services, such as replies to your
              questions, showing and appointment coordination, listings or
              information you asked for, and occasional follow-ups about your
              real estate plans.
            </p>
          ),
        },
        {
          heading: "How you opt in",
          body: (
            <p>
              You opt in by entering your mobile number on a form on this site,
              or by texting us first. Giving your number is optional and is
              never a condition of any service.
            </p>
          ),
        },
        {
          heading: "Frequency and cost",
          body: (
            <p>
              Message frequency varies based on your conversation with us. Msg
              &amp; data rates may apply, depending on your mobile plan.
            </p>
          ),
        },
        {
          heading: "Opting out and help",
          body: (
            <>
              <p>
                Reply STOP to any message to stop receiving texts. You can also
                reply CANCEL, END, QUIT, or UNSUBSCRIBE. You&apos;ll get one
                message confirming you&apos;ve been removed, and no further
                texts after that unless you opt in again.
              </p>
              <p>
                Reply HELP for help, or contact us at{" "}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or{" "}
                <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>.
              </p>
            </>
          ),
        },
        {
          heading: "Carriers",
          body: (
            <p>
              Mobile carriers are not liable for delayed or undelivered
              messages.
            </p>
          ),
        },
        {
          heading: "Privacy",
          body: (
            <p>
              We do not sell or share your mobile number or text message
              consent with third parties for their marketing. See our{" "}
              <Link href="/privacy">Privacy Policy</Link> for details.
            </p>
          ),
        },
        {
          heading: "Using this website",
          body: (
            <>
              <p>
                Content on this site is general information, not legal,
                financial, or tax advice. Market statistics and listing
                information are believed to be reliable but are not guaranteed.
              </p>
              <p>
                Contacting us through this site does not create an agency or
                representation relationship. Representation requires a written
                agreement with CIR Realty.
              </p>
              <p>
                REALTOR&reg; and MLS&reg; are trademarks of The Canadian Real
                Estate Association (CREA).
              </p>
            </>
          ),
        },
        {
          heading: "Contact",
          body: (
            <p>
              Jonathan Munan, Mugano Ventures Inc.
              <br />
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <br />
              <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
              <br />
              {siteConfig.address.display}
            </p>
          ),
        },
      ]}
    />
  );
}
