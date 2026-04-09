import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Talha",
  description:
    "Operator, product thinker. 3+ years solving problems at scale. Ex-PhonePe · IIT Kanpur MBA · Strategy Intern at Mastercard.",
  openGraph: {
    title: "Mohd Talha Masood",
    description:
      "Operator, product thinker. 3+ years solving problems at scale. Ex-PhonePe · IIT Kanpur MBA · Strategy Intern at Mastercard.",
    url: "https://talhamasood.me",
    siteName: "Mohd Talha Masood",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohd Talha Masood",
    description: "Operator, product thinker. Ex-PhonePe · IIT Kanpur MBA · Mastercard.",
  },
  metadataBase: new URL("https://talhamasood.me"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Prevent theme flash on load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme');if(t)document.documentElement.setAttribute('data-theme',t);})();`,
          }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
