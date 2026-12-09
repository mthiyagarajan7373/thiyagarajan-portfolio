import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thiyagarajan | Full Stack Developer & React Native Engineer",
  description:
    "Portfolio of Thiyagarajan, a Full Stack Developer and React Native Engineer building modern web and cross-platform mobile experiences.",
  keywords: [
    "Thiyagarajan",
    "Full Stack Developer",
    "React Native Engineer",
    "MERN",
    "Next.js",
    "NestJS",
  ],
  openGraph: {
    title: "Thiyagarajan | Full Stack Developer & React Native Engineer",
    description:
      "Full Stack Developer and React Native Engineer building useful web and mobile experiences.",
    type: "website",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
