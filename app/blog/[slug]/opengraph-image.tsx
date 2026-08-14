import { ImageResponse } from "next/og";
import { getPost, posts } from "@/lib/blog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Jonathan Munan | Calgary Real Estate";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.meta.slug }));
}

const BAR_HEIGHTS = [46, 70, 94, 70, 46];

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.meta.title ?? "Calgary Market Insights";
  const tag = post?.meta.tag ?? "Insights";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#151819",
          color: "#ffffff",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: "12px",
            height: "94px",
          }}
        >
          {BAR_HEIGHTS.map((height, index) => (
            <div
              key={index}
              style={{
                width: "16px",
                height: `${height}px`,
                background: "#9CA89C",
              }}
            />
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#9CA89C",
              fontWeight: 700,
            }}
          >
            {tag}
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: title.length > 46 ? 58 : 72,
              fontWeight: 700,
              textTransform: "uppercase",
              lineHeight: 1.04,
              maxWidth: "1000px",
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#C4C5C6",
          }}
        >
          <div style={{ fontWeight: 700, color: "#ffffff" }}>
            Jonathan Munan
          </div>
          <div>jonathanmunan.com</div>
        </div>
      </div>
    ),
    size,
  );
}
