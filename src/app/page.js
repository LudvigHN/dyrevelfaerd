import Hero from "@/components/Hero/Hero";
import HomeAbout from "@/components/About/About";
import Image from "next/image";
import NewsLetter from "@/components/NewsLetter/NewsLetter";
import InNeed from "@/components/InNeed/InNeed";

export default function Home() {
  return <main>
    <Hero/>
    <HomeAbout></HomeAbout>
    <NewsLetter></NewsLetter>
    <InNeed></InNeed>
  </main>
  
}
