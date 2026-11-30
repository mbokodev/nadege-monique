import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./portfolio.css";
const inter = localFont({src:[{path:"./fonts/inter/normal-100-900.woff2",weight:"100 900",style:"normal"}],variable:"--font-sans",display:"swap"});
export const metadata: Metadata = {
 metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://nadegemonique.com"),
 title:"Nadège Monique — Entrepreneure & dirigeante",
 description:"NGO Sidjeck Nadège Monique, PDG et fondatrice de MBSP SARL à Douala.",
 robots:{index:false,follow:false},
};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="fr" className={inter.variable}><body>{children}</body></html>;}
