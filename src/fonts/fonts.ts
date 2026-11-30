import { Open_Sans, Poppins } from "next/font/google";

// may want to experiment with fonts from designer

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--body-font",
  fallback: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
  display: "swap"
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--heading-font",
  fallback: ["Trebuchet MS", "Helvetica", "Arial", "sans-serif"],
  display: "swap",
});

export {
  openSans,
  poppins
};