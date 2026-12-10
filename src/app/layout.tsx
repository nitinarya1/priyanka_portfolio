import type { Metadata } from "next";
import { Cinzel, Cinzel_Decorative, Crimson_Pro, IM_Fell_English } from "next/font/google";
import "./globals.css";

const display = Cinzel_Decorative({ subsets: ["latin"], weight: ["700", "900"], variable: "--font-display" });
const caps = Cinzel({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-caps" });
const body = Crimson_Pro({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-body" });
const quill = IM_Fell_English({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-quill" });

export const metadata: Metadata = {
  title: "Priyanka Garg — Placement, Analytics & Marketing",
  description:
    "Priyanka Garg, MBA (Operations & Marketing), Placement & Retention at Pazcare. Insurance risk and quote analysis, marketing analytics and brand strategy, heading toward marketing and growth roles.",
  keywords: ["Priyanka Garg", "Marketing", "Brand Strategy", "Placement & Retention", "Pazcare", "Power BI", "MBA", "AKGIM"],
  openGraph: {
    title: "Priyanka Garg — Placement, Analytics & Marketing",
    description: "Reading the numbers behind a decision, and turning them into clear choices.",
    type: "website",
  },
};

// Applies the saved theme before first paint so there is no flash.
const themeScript = `
try {
  var t = localStorage.getItem('pg-theme');
  var h = localStorage.getItem('pg-house');
  if (t !== 'day' && t !== 'night') t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day';
  if (['gryffindor', 'slytherin', 'ravenclaw', 'hufflepuff'].indexOf(h) < 0) h = 'gryffindor';
  document.documentElement.dataset.theme = t;
  document.documentElement.dataset.house = h;
} catch (e) {}
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="day"
      data-house="gryffindor"
      suppressHydrationWarning
      className={`${display.variable} ${caps.variable} ${body.variable} ${quill.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
