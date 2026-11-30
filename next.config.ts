import type { NextConfig } from "next";
const config: NextConfig = {
 output:"standalone",
 async redirects(){return [
  {source:"/nadege-monique",destination:"/",permanent:true},
  {source:"/index.html",destination:"/",permanent:true},
  {source:"/:path*",has:[{type:"host",value:"www.nadegemonique.com"}],destination:"https://nadegemonique.com/:path*",permanent:true},
 ];},
};
export default config;
