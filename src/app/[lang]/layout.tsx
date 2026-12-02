import type { Metadata } from "next";
import { Archivo, Epilogue } from "next/font/google";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RevealInit } from "@/components/RevealInit";
import { getDictionary, hasLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import "../globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const epilogue = Epilogue({ subsets: ["latin"], variable: "--font-epilogue" });

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.title, template: `%s | ${site.legalName}` },
    description: dict.meta.description,
    alternates: { languages: { en: "/en", id: "/id" } },
    openGraph: { title: dict.meta.title, description: dict.meta.description, siteName: site.legalName },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={lang} className={`${archivo.variable} ${epilogue.variable}`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide reveal elements only when JS can bring them back */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans">
        <Header lang={lang} dict={dict.nav} />
        <main>{children}</main>
        <Footer lang={lang} dict={dict} />
        <RevealInit />
      </body>
    </html>
  );
}
