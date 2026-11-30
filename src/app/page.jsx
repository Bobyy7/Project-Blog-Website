import { Header } from "@/components/header";
import { MainHeader } from "@/components/mainheader";
import { MainHero } from "@/components/mainhero";

import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-white w-screen h-screen">
      <Header />
      <MainHeader />
      <MainHero />
    </div>
  );
}
