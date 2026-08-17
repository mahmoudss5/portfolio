import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mahmoud Alaa — Backend Engineer",
  description: "Backend engineer, competitive programmer, and ICPC coach building reliable systems and teaching others to solve hard problems.",
  keywords: ["Mahmoud Alaa", "Backend Developer", "Spring Boot", "Competitive Programming", "ICPC Coach"],
  openGraph: { title: "Mahmoud Alaa — Backend Engineer", description: "Building systems. Solving difficult problems. Teaching others.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
