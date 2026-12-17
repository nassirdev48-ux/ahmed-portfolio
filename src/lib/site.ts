export const siteConfig = {
  name: "Ahmed Abdi Nassir",
  brand: "nassirDev",

  title:
    "Ahmed Abdi Nassir | Full-Stack Software Developer",

  description:
    "Full-stack software developer based in Nairobi, Kenya. Building modern web applications, REST APIs, marketplaces and business software using Next.js, React, Django and PostgreSQL.",

  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  ).replace(/\/+$/, ""),

  email: "nassirdev48@gmail.com",

  github: "https://github.com/nassirdev48-ux",

  linkedin:
    "https://www.linkedin.com/in/nassir-ahmed-884410426",

  location: "Nairobi, Kenya",
};