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
    <html lang="en">
      <head>
        <link rel="icon" href="/assets/images/favicon.ico" sizes="48x48" />
      </head>
      <body style={{ fontFamily: "Arial, sans-serif", margin: "2rem" }}>
        {children}
      </body>
    </html>
  );
}
