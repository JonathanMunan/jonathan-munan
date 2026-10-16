import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Jonathan Munan and Mugano Ventures Inc. collect, use, and protect your personal information, including text message consent.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title="Privacy Policy"
      description="What I collect when you use this site or get in touch, how it's used, and the choices you have."
      updated="October 16, 2026"
      sections={[
        {
          heading: "Who we are",
          body: (
            <p>
              This website is operated by Mugano Ventures Inc. on behalf of
              Jonathan Munan, a Realtor with CIR Realty in Calgary, Alberta.
              Real estate services are provided through CIR Realty. In this
              policy, &quot;we&quot;, &quot;us&quot;, and &quot;our&quot; mean
              Mugano Ventures Inc. and Jonathan Munan.
            </p>
          ),
        },
        {
          heading: "Information we collect",
          body: (
            <>
              <p>Information you give us, such as:</p>
              <ul>
                <li>Your name, email address, and phone number</li>
                <li>
                  Property details, price range, preferred areas, and anything
                  you write in a message or questionnaire
                </li>
              </ul>
              <p>
                Information collected automatically when you visit, such as the
                pages you view, your browser and device type, and the site that
                referred you. We use cookies and similar tools for this,
                including Google Analytics, the Meta Pixel, and Follow Up Boss
                website tracking.
              </p>
            </>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <ul>
              <li>To reply to your inquiry and provide real estate services</li>
              <li>
                To send what you asked for, such as a home valuation, buyer&apos;s
                guide, listings, or market updates
              </li>
              <li>
                To follow up about your real estate plans by email, phone, or
                text message
              </li>
              <li>To understand how the site is used and improve it</li>
              <li>To meet legal and regulatory requirements</li>
            </ul>
          ),
        },
        {
          heading: "Text messages",
          body: (
            <p>
              If you give us your mobile number, you agree to receive text
              messages from Mugano Ventures Inc. (Jonathan Munan, Realtor with
              CIR Realty) about your inquiry and related real estate services.
              Message frequency varies. Msg &amp; data rates may apply. Reply
              STOP to opt out at any time or HELP for help. Giving your number
              is optional and is never a condition of any service. Full details
              are in our <Link href="/terms">SMS Terms</Link>.
            </p>
          ),
        },
        {
          heading: "Terms and Conditions",
          body: (
            <ol className="list-decimal space-y-2">
              <li>
                We use SMS to confirm appointments, send reminders, and notify
                clients of schedule updates or important changes.
              </li>
              <li>
                You can cancel the SMS service at any time. Just text
                &quot;STOP&quot;. After you send the SMS message &quot;STOP&quot;
                to us, we will send you an SMS message to confirm that you have
                been unsubscribed. After this, you will no longer receive SMS
                messages from us. If you want to join again, just sign up as you
                did the first time, and we will start sending SMS messages to you
                again.
              </li>
              <li>
                If you are experiencing issues with the messaging program, you
                can reply with the keyword &quot;HELP&quot; for more assistance,
                or you can get help directly at{" "}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
              </li>
              <li>Carriers are not liable for delayed or undelivered messages.</li>
              <li>
                As always, message and data rates may apply for any messages
                sent to you from us and to us from you. Message frequency may
                vary. If you have any questions about your text plan or data
                plan, it is best to contact your wireless provider.
              </li>
              <li>
                If you have any questions regarding privacy, please read our
                privacy policy:{" "}
                <Link href="/privacy">{`${siteConfig.url}/privacy`}</Link>
              </li>
            </ol>
          ),
        },
        {
          heading: "How we share information",
          body: (
            <>
              <p>We do not sell your personal information. We share it only:</p>
              <ul>
                <li>
                  With service providers who help us run this site and our
                  business, such as our CRM (Follow Up Boss), email delivery,
                  and analytics providers, who may use it only to provide those
                  services to us
                </li>
                <li>With CIR Realty, the brokerage I work through</li>
                <li>
                  With people involved in your transaction, such as lenders,
                  lawyers, inspectors, or other agents, when you ask us to or
                  when it&apos;s needed to complete the transaction
                </li>
                <li>When required by law</li>
              </ul>
              <p>
                <strong>
                  We do not sell, rent, or share your mobile phone number or
                  text message consent with third parties or affiliates for
                  their marketing or promotional purposes. Text messaging
                  originator opt-in data and consent are excluded from all of
                  the sharing described in this policy and will not be shared
                  with any third parties.
                </strong>
              </p>
            </>
          ),
        },
        {
          heading: "Your choices",
          body: (
            <ul>
              <li>Reply STOP to any text message to stop texts.</li>
              <li>Use the unsubscribe link in any marketing email.</li>
              <li>
                Block or delete cookies in your browser settings. Parts of the
                site may not work as well without them.
              </li>
            </ul>
          ),
        },
        {
          heading: "Keeping your information safe",
          body: (
            <p>
              We keep personal information only as long as we need it for the
              purposes above or as the law requires, and we use reasonable
              safeguards to protect it. No method of sending or storing data is
              completely secure.
            </p>
          ),
        },
        {
          heading: "Access and corrections",
          body: (
            <p>
              Under Alberta&apos;s Personal Information Protection Act, you can
              ask to see the personal information we hold about you, ask us to
              correct it, or withdraw your consent. Contact us using the details
              below.
            </p>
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
        {
          heading: "Changes to this policy",
          body: (
            <p>
              We may update this policy from time to time. The date at the top
              shows when it last changed.
            </p>
          ),
        },
      ]}
    />
  );
}
