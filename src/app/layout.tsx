import type { Metadata } from "next";
import "./globals.css";

 export const metadata: Metadata = {
  title: "Chef's Canvas",
  description: "Restaurant Menu",
  verification: {
    google: "Zclhb8w9s2BqhLLq6TCB3bSPmHhihVGj_5I0SDk1PwE",
    other: {
      "msvalidate.01": "6510675E11F4F85296B2DFF2883FFB4D",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display&family=Cormorant+Garamond&family=Libre+Baskerville&family=EB+Garamond&family=Lora&family=Merriweather&family=DM+Serif+Display&family=Bodoni+Moda&family=Fraunces&family=Montserrat&family=Raleway&family=Poppins&family=Source+Sans+3&family=Lato&family=Open+Sans&family=Manrope&family=Work+Sans&family=Nunito+Sans&family=Inter&family=Mulish&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
