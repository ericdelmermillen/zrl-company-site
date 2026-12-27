import { type Metadata } from "next";
import { type ChildrenProps } from "@/typing/interfaces";
import { AppContextProvider } from "@/contexts/AppContext";
import { ModalContextProvider } from "@/contexts/ModalContext";
import { openSans, poppins } from "@/fonts/fonts";
import { COMPANY_NAME, COMPANY_URL } from "@/constants/company";
import { Toaster } from "@/components/Toaster/Toaster";
import ColorThemeWrapper from "@/components/ColorThemeWrapper/ColorThemeWrapper";
import Footer from "@/components/Footer/Footer";
import IsLoading from "@/components/IsLoading/IsLoading";
import Modal from "@/components/Modal/Modal";
import Navbar from "@/components/Navbar/Navbar";
import RouteWatcher from "@/components/RouteWatcher/RouteWatcher";
import "./globals.scss";

// *** need page for newsletter subscribe confirmation and unsubscribe (?)
// *** separate pages for Privacy and T & S
const RootLayout = ({ children }: Readonly<ChildrenProps>) => {
  return (
    <html 
      lang="en"
      suppressHydrationWarning 
      data-scroll-behavior="smooth"
      className={`${openSans.variable} ${poppins.variable}`}
    >
      <body>
        <AppContextProvider>
          <ColorThemeWrapper>
            <ModalContextProvider>
              <RouteWatcher />
              <Toaster />
              <IsLoading />
              <Navbar />
              <Modal />
              <div className="app">
                {children}
              </div>
              <Footer />
            </ModalContextProvider>
          </ColorThemeWrapper>
        </AppContextProvider>
      </body>
    </html>
  );
};


const metadata: Metadata = {
  title: {
    default: `${COMPANY_NAME} | Full-Stack Software Agency`,
    template: `%s | ${COMPANY_NAME}`,
  },
  description:
    "Custom full-stack web application development, cloud architecture, and modern software solutions for startups and growing businesses.",
  keywords: [
    "Software Agency",
    "Full-Stack Development",
    "React",
    "Next.js",
    "TypeScript",
    "Cloud Architecture",
    "AWS",
    "Toronto Software Agency",
  ],
  authors: [{ name: COMPANY_NAME, url: COMPANY_URL }],
  creator: COMPANY_NAME,
  metadataBase: new URL(COMPANY_URL),
  openGraph: {
    title: `${COMPANY_NAME} | Full-Stack Software Agency`,
    description:
      "Custom full-stack web application development, cloud architecture, and modern software solutions.",
    url: COMPANY_URL,
    siteName: COMPANY_NAME,
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_NAME} | Full-Stack Software Agency`,
    description:
      "Custom full-stack web application development, cloud architecture, and modern software solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default RootLayout;
export { metadata };