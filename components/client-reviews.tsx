import { siteConfig } from "@/config/site";
import { featuredReview, ratings, reviews } from "@/lib/reviews";
import { Container } from "./layout/container";

export function ClientReviews({ id = "reviews" }: { id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-32 border-t border-rule">
      <Container className="py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id={`${id}-heading`} className="text-3xl font-medium tracking-tight sm:text-[38px]">
            Client reviews
          </h2>
          <div className="flex flex-wrap border border-ink">
            {ratings.map((rating, index) => (
              <div
                key={rating.platform}
                className={`px-4 py-2.5 ${index < ratings.length - 1 ? "border-r border-ink" : ""}`}
              >
                <span className="font-mono text-xl">{rating.value}</span>
                <span className="ml-2 text-[13px] text-ash-ink">{rating.platform}</span>
              </div>
            ))}
          </div>
        </div>

        <figure className="mt-10 flex flex-wrap gap-x-12 gap-y-4 border-t-[3px] border-ink pb-10 pt-7">
          <blockquote className="min-w-0 flex-[3_1_560px] text-[22px] leading-snug tracking-tight sm:text-[28px]">
            &ldquo;{featuredReview.quote}&rdquo;
          </blockquote>
          <figcaption className="flex min-w-0 flex-[1_1_220px] flex-col gap-0.5 text-sm text-ash-ink">
            <span className="text-base font-medium text-ink">{featuredReview.name}</span>
            {featuredReview.context ? <span>{featuredReview.context}</span> : null}
            <span className="mt-1.5 font-mono text-xs">
              {featuredReview.source} · {featuredReview.date}
            </span>
          </figcaption>
        </figure>

        <div className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col gap-4 border-b border-rule py-6 pr-6"
            >
              <blockquote className="leading-relaxed">&ldquo;{review.quote}&rdquo;</blockquote>
              <figcaption className="mt-auto text-sm text-ash-ink">
                <span className="font-medium text-ink">{review.name}</span>
                {review.context ? <span> · {review.context}</span> : null}
                <span className="block font-mono text-xs">
                  {review.source} · {review.date}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <a
          href={siteConfig.googleReviewsHref}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-block font-medium underline underline-offset-4"
        >
          Read every review on Google
        </a>
      </Container>
    </section>
  );
}
