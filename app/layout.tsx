import type { Metadata } from "next";
import type { ReactNode } from "react";
import Analytics from "../components/Analytics";
import "./globals.css";
import "./traffic.css";
import "maplibre-gl/dist/maplibre-gl.css";

const canonical="https://chrisizworski.com/national-tools/fort-madison-live/";
export const metadata:Metadata={
  metadataBase:new URL(canonical),
  authors:[{name:"Chris Izworski",url:"https://chrisizworski.com/chris-izworski/"}],
  creator:"Chris Izworski",
  title:{default:"Fort Madison Bridge Opening Predictor & Live Train Watch | Chris Izworski",template:"%s | Fort Madison Live | Chris Izworski"},
  description:"Compare predicted bridge openings in Fort Madison with Mississippi River tow traffic, train activity and the live camera. By Chris Izworski.",
  keywords:["Chris Izworski","Fort Madison bridge opening","Fort Madison live camera","Fort Madison train cam","Fort Madison railfan","Fort Madison swing bridge","BNSF Fort Madison","Southwest Chief Fort Madison","Fort Madison barge traffic","Iowa train watching"],
  alternates:{canonical},
  openGraph:{title:"Fort Madison Bridge Opening Predictor + Live Train Watch | Chris Izworski",description:"Know when the Fort Madison swing bridge, trains and Mississippi River traffic are most worth watching. By Chris Izworski.",url:canonical,siteName:"Fort Madison Bridge + Train Watch | Chris Izworski",type:"website"},
  twitter:{card:"summary_large_image",title:"Fort Madison Bridge Opening Predictor + Live Train Watch | Chris Izworski",description:"Compare swing bridge openings, train activity and Mississippi River traffic in Fort Madison. By Chris Izworski."},
  robots:{index:true,follow:true}
};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body>{children}<Analytics/></body></html>}
