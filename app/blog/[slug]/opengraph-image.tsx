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
          background: "#ffffff",
          color: "#151819",
          padding: "64px 80px",
          fontFamily: "sans-serif",
          borderTop: "14px solid #151819",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", height: "70px" }}>
            {BAR_HEIGHTS.map((height, index) => (
              <div
                key={index}
                style={{
                  width: "13px",
                  height: `${Math.round(height * 0.75)}px`,
                  marginBottom: index === 1 || index === 3 ? "10px" : "0px",
                  background: "#9CA89C",
                }}
              />
            ))}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#5F6B5F",
              border: "2px solid #151819",
              padding: "8px 18px",
            }}
          >
            {tag}
          </div>
        </div>

        <div
          style={{
            fontSize: title.length > 46 ? 64 : 76,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.06,
            maxWidth: "1020px",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #151819",
            paddingTop: "22px",
            fontSize: 26,
            color: "#3C4244",
          }}
        >
          <div style={{ fontWeight: 700, color: "#151819", letterSpacing: "0.12em" }}>
            JONATHAN MUNAN
          </div>
          <div>jonathanmunan.com</div>
        </div>
      </div>
    ),
    size,
  );
}
