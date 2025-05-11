import { ArrowLongRightIcon } from "@heroicons/react/24/solid"
import Link from "next/link"

// components/CallToAction.tsx
export const CallToAction = () => {
  // pitch logic or props

  return (
    <section className="bg-white text-white py-12 text-center">
      <div className="flex justify-center">
     <Cta1 link={"/services#contact"} text={"Lets Talk"} className="!px-4 !py-2 !text-[12px] text-blue-600 hover:text-white"/>
      </div>
    </section>
  )
}

interface Cta1Props{
  link: string;
  text: string;
  className?: string;
  textSize?: string;
  light?: boolean;
}

export const Cta1: React.FC<Cta1Props> = ({link, text, className, textSize, light})  => {
  return  <Link href={link}>
  <button className={`group rounded-4xl cursor-pointer hover:bg-blue-500 transition-colors  bg-transparent border border-blue-500 ${className}`}>
    <div className={` flex items-center ${light ? "font-normal" : "font-bold"} justify-between gap-2`}>
    <p className={`${textSize}`}>{text}</p>
    <ArrowLongRightIcon width={25} className="group-hover:text-white transition-colors text-blue-500 " />
    </div>
    </button></Link>
}

interface Cta2Props{
  text: string;
  className?: string;
  textSize?: string;
}

export const Cta2: React.FC<Cta2Props> = ({text, className, textSize})  => {
  return <button type="submit" className={`group rounded-4xl cursor-pointer hover:bg-blue-500 transition-colors  bg-transparent border border-blue-500 ${className}`}>
    <div className=" flex items-center font-bold justify-between gap-2">
    <p className={`${textSize}`}>{text}</p>
    <ArrowLongRightIcon width={25} className="group-hover:text-white transition-colors text-blue-500 " />
    </div>
    </button>
}