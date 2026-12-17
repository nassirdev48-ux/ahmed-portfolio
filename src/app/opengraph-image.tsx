import { ImageResponse } from "next/og";

export const alt =
  "Ahmed Abdi Nassir | Full-Stack Software Developer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#151515",
          color: "#ffffff",
          padding: 70,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 34,
            fontWeight: 700,
            marginBottom: 45,
          }}
        >
          <span style={{ color: "#4ade80" }}>
            {"</>"}
          </span>
          <span style={{ marginLeft: 15 }}>
            nassir
          </span>
          <span style={{ color: "#4ade80" }}>
            Dev
          </span>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 65,
            fontWeight: 800,
          }}
        >
          Ahmed Abdi Nassir
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 35,
            color: "#4ade80",
            marginTop: 15,
          }}
        >
          Full-Stack Software Developer
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 25,
            color: "#a1a1aa",
            marginTop: 25,
          }}
        >
          Building modern, scalable software solutions.
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 45,
          }}
        >
          {[
            "Next.js",
            "React",
            "Django",
            "Python",
            "PostgreSQL",
            "AWS",
          ].map((tech) => (
            <div
              key={tech}
              style={{
                display: "flex",
                padding: "12px 18px",
                fontSize: 20,
                borderRadius: 8,
                background: "#242424",
                border: "1px solid #404040",
              }}
            >
              {tech}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 45,
            fontSize: 20,
            color: "#a1a1aa",
          }}
        >
          Nairobi, Kenya | Available for remote opportunities
        </div>
      </div>
    ),
    size
  );
}