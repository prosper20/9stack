import { ArrowLongRightIcon } from "@heroicons/react/24/solid"
import Link from "next/link"

// components/CallToAction.tsx
export const CallToAction = () => {
  // pitch logic or props

  return (
    <section className="bg-blue-600 text-white py-12 text-center">
      <h2 className="text-3xl font-bold mb-4">You’ve got a project in mind?</h2>
      <p className="mb-6">Let’s bring it to life with the 9stack team.</p>
      <button className="bg-white text-blue-600 px-6 py-2 font-semibold">Get Started</button>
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