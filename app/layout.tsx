import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kouser Parveen | Frontend Developer",
  description:
    "Frontend Developer specializing in React.js, Next.js, Tailwind CSS, and modern web applications.",

  keywords: [
    "Kouser Parveen",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Portfolio",
    "Tailwind CSS",
  ],

  authors: [{ name: "Kouser Parveen" }],

  creator: "Kouser Parveen",

  openGraph: {
    title: "Kouser Parveen Portfolio",
    description:
      "Modern Portfolio built with Next.js and Tailwind CSS.",
    type: "website",
    url: "https://your-vercel-link.vercel.app",
    images: [
      {
        url: "/preview.png",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}