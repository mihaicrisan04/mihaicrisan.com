import localFont from "next/font/local";

// Only the Square variant is used (year labels on /work). Vendored from the
// `geist` package so the other four pixel variants never get preloaded.
export const geistPixel = localFont({
  src: "./fonts/GeistPixel-Square.woff2",
  variable: "--font-geist-pixel-square",
  weight: "500",
  adjustFontFallback: false,
});

// Intern (https://github.com/bvvst/intern) is the site's text face.
export const intern = localFont({
  src: "./fonts/Intern-Variable.woff2",
  variable: "--font-intern",
  weight: "100 900",
  display: "swap",
});
