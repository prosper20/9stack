import Link from "next/link"
import { Cta1 } from "./CallToAction";


// components/Navbar.tsx
export const Navbar = () => {
  
  return (
<header className="mx-auto w-full h-[134px] fixed top-0 left-0 bg-background/10 before:absolute before:inset-0 before:bg-gradient-to-b before:from-black/90 before:to-transparent before:content-[''] place-content-center !z-[9999]">
<div style={{backgroundColor: 'rgba(0,0,0,0.01)'}}></div>
      <div className=" w-[100%] flex !px-[5%] h-[47px] justify-between items-center py-4">
        <Link className="z-50" href="/"><div className="text-xl font-bold text-white">9stack</div></Link>
        <nav className="flex !z-[115] gap-11  text-[14px] items-center">
         
          <Link href="/" className="font-bold">Home</Link>
          <Link href="/services" className="font-bold">Services</Link>
          <Link href="/why-us" className="font-bold">Why Us</Link>
          <Link href="/projects" className="font-bold">Projects</Link>
          <Link href="/blog" className="font-bold">blogs<span className="rounded-[9999px] !px-[8px] !py-[3px] !ml-[5px] bg-blue-500 ">2</span></Link>
          <Cta1 link={"#contact"} text={"Lets Talk"} className={"!px-3 !py-2 "}></Cta1>
        </nav>
      </div>
    </header>
  )
}
