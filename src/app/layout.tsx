import type { Metadata } from "next";
import "./globals.css";
import { portfolio } from "@/config/portfolio.config";
import RevealObserver from "@/components/RevealObserver";
import QuickSearch from "@/components/QuickSearch";

export const metadata: Metadata = {
  title: portfolio.site.title,
  description: portfolio.site.description,
  openGraph: {
    title: portfolio.site.title,
    description: portfolio.site.description,
    url: portfolio.site.url,
    siteName: portfolio.name,
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: portfolio.site.title,
    description: portfolio.site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var saved = localStorage.getItem('theme');
                  var preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  var theme = saved || preferred;
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <RevealObserver />
        <QuickSearch />
        {children}
      </body>
    </html>
  );
}
