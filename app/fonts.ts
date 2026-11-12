import localFont from "next/font/local";

// Intern (https://github.com/bvvst/intern) is the site's text face.
export const intern = localFont({
  src: "./fonts/Intern-Variable.woff2",
  variable: "--font-intern",
  weight: "100 900",
  display: "swap",
});
