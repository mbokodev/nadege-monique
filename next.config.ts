import type { NextConfig } from "next";
const config: NextConfig = { output:"standalone", async redirects(){return [{source:"/nadege-monique",destination:"/",permanent:true}];} };
export default config;
