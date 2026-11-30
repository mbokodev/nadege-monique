import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteUrl, seoTitle, seoDescription } from "@/config/seo";
import "./globals.css";
import "./portfolio.css";
const inter = localFont({src:[{path:"./fonts/inter/normal-100-900.woff2",weight:"100 900",style:"normal"}],variable:"--font-sans",display:"swap"});
export const metadata: Metadata = {
 metadataBase: new URL(siteUrl),
 title: seoTitle,
 description: seoDescription,
 applicationName: "Nadège Monique",
 authors: [{name:"NGO Sidjeck Nadège Monique",url:siteUrl}],
 creator: "NGO Sidjeck Nadège Monique",
 alternates: {canonical:"/"},
 robots: {index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large"}},
 openGraph: {type:"website",locale:"fr_CM",url:"/",siteName:"Nadège Monique",title:seoTitle,description:seoDescription,images:[{url:"/opengraph-image",width:1200,height:630,alt:"Nadège Monique, PDG et fondatrice de MBSP SARL à Douala"}]},
 twitter:{card:"summary_large_image",title:seoTitle,description:seoDescription,images:[{url:"/opengraph-image",alt:"Nadège Monique, fondatrice de MBSP SARL"}]},
};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="fr-CM" className={inter.variable}><body>{children}</body></html>;}
