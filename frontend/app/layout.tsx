import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.skynamecat.dpdns.org"),
  title: "skynamecat — 数字世界里的安静角落",
  description: "skynamecat 的个人主页：想法、创造，以及一些不急着抵达的探索。",
  icons: {
    icon: [{ url: "/favicon.svg?v=2", type: "image/svg+xml" }],
    shortcut: "/favicon.svg?v=2",
  },
  openGraph: {
    title: "skynamecat — 数字世界里的安静角落",
    description: "想法、创造，以及一些不急着抵达的探索。",
    images: [{ url: "/og.png", width: 1792, height: 900, alt: "skynamecat 的安静数字角落" }],
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "skynamecat — 数字世界里的安静角落",
    description: "想法、创造，以及一些不急着抵达的探索。",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          (() => {
            let theme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
            try { theme = localStorage.getItem('sky-theme') || theme; } catch {}
            document.documentElement.dataset.theme = theme;
          })();
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
