import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/mthiyagarajan7373"),
  title: "Thiyagarajan | Full Stack Developer & React Native Engineer",
  description:
    "Portfolio of Thiyagarajan, a Full Stack Developer and React Native Engineer specializing in MERN, React Native, Next.js and NestJS.",
  keywords: ["Thiyagarajan", "Full Stack Developer", "React Native Engineer", "MERN", "Next.js", "NestJS"],
  openGraph: {
    title: "Thiyagarajan | Full Stack Developer",
    description: "Full Stack Developer and React Native Engineer specializing in modern web and cross-platform applications.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
