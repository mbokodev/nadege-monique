import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
export const alt = "Nadège Monique — PDG et fondatrice de MBSP SARL à Douala";
export const size = {width:1200,height:630};
export const contentType = "image/png";
export default async function Image() {
 const portrait = await readFile(join(process.cwd(),"public/nadege-monique/portrait.jpeg"));
 return new ImageResponse(
  <div style={{display:"flex",width:"100%",height:"100%",background:"#ecf0f3",color:"#182e43",padding:56,alignItems:"center",justifyContent:"space-between"}}>
   <div style={{display:"flex",flexDirection:"column",width:680}}>
    <div style={{display:"flex",fontSize:23,color:"#865d3f",marginBottom:30}}>ENTREPRENEURE · DOUALA, CAMEROUN</div>
    <div style={{display:"flex",fontSize:76,fontWeight:700,lineHeight:1.05}}>Nadège Monique</div>
    <div style={{display:"flex",fontSize:31,color:"#416a90",marginTop:24}}>PDG & fondatrice de MBSP SARL</div>
    <div style={{display:"flex",fontSize:25,marginTop:26}}>Développement commercial · Achats · Projets</div>
    <div style={{display:"flex",fontSize:24,color:"#865d3f",marginTop:52}}>nadegemonique.com</div>
   </div>
   {/* Native image required by the ImageResponse renderer. */}
   <img alt="" src={`data:image/jpeg;base64,${portrait.toString("base64")}`} width={310} height={490} style={{objectFit:"cover",objectPosition:"center",borderRadius:22}} />
  </div>,size
 );
}
