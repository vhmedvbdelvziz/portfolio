import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/providers/ThemeProvider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ahmed Abdelaziz | Computer Science Student & Developer",
  description:
    "Portfolio of Ahmed Abdelaziz, a Computer Science student from the Arab Open University, Cairo, Egypt. Showcasing projects, skills, and experience in web development.",
  keywords: [
    "Ahmed Abdelaziz",
    "Portfolio",
    "Web Developer",
    "Computer Science",
    "Arab Open University",
    "Cairo",
    "Egypt",
  ],
  authors: [{ name: "Ahmed Abdelaziz" }],
  creator: "Ahmed Abdelaziz",
  openGraph: {
    title: "Ahmed Abdelaziz | Portfolio",
    description:
      "Computer Science student and web developer from Cairo, Egypt",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} font-poppins bg-[#f6f6f6] dark:bg-[#0f0f0f] transition-colors duration-300`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
