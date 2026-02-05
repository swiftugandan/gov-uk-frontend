import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GOV.UK Frontend CDN",
  description: "Local CDN server for GOV.UK Frontend assets",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="govuk-template govuk-template--rebranded">
      <head>
        <meta name="theme-color" content="#1d70b8" />
        <link
          rel="icon"
          sizes="48x48"
          href="/assets/rebrand/images/favicon.ico"
        />
        <link
          rel="icon"
          sizes="any"
          href="/assets/rebrand/images/favicon.svg"
          type="image/svg+xml"
        />
        <link
          rel="mask-icon"
          href="/assets/rebrand/images/govuk-icon-mask.svg"
          color="#1d70b8"
        />
        <link
          rel="apple-touch-icon"
          href="/assets/rebrand/images/govuk-icon-180.png"
        />
        <link rel="manifest" href="/assets/rebrand/manifest.json" />
      </head>
      <body style={{ fontFamily: "Arial, sans-serif", margin: "2rem" }}>
        {children}
      </body>
    </html>
  );
}
