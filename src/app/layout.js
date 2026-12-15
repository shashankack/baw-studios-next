import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import RevealEffects from "@/components/RevealEffects";
import SiteFooter from "@/components/SiteFooter";
import SmoothScroll from "@/components/SmoothScroll";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata = {
  title: {
    default:
      "BAW Studio – Building brands for those who are bored of blending in",
    template: "%s – BAW Studio",
  },
  description:
    "BAW Studio is a Bengaluru branding, imagery and production studio building brands for those who are bored of blending in.",
  icons: { icon: "/favicon.svg" },
};

export const viewport = { themeColor: "#FCF3E3" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs before first paint so reveal-on-scroll content does not flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: 'document.documentElement.classList.add("js")',
          }}
        />
      </head>
      <body>
        <Analytics />
        <Header />
        <div className="frame">
          <main id="top">{children}</main>
          <SiteFooter />
        </div>
        <RevealEffects />
        <SmoothScroll />
      </body>
    </html>
  );
}
