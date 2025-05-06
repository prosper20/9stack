import Link from "next/link"
import { ContactForm } from "./ContactForm"
import { FaInstagram, FaLinkedin, FaFacebook, FaTwitter } from 'react-icons/fa'

// components/Footer.tsx
export const Footer = () => {
  return (
    <footer className=" text-white py-8">
      <ContactForm />
      <div className=" mx-auto text-center !px-[5%] bg-[#111111]">
        <div className="w-full h-[1px] lg:bg-gray-600 !mb-[40px]"/>
        <div className="flex w-full justify-between !pb-14">
        <div className="flex w-full items-center flex-col-reverse !gap-9 md:gap-0 lg:flex-row justify-between">
        <div className="lg:flex hidden justify-between items-center gap-6">
          <h1 className="text-[22px] font-bold">9stack</h1>
          <p>En</p>
        </div>
        <div className="text-[22px] flex items-center justify-between gap-4">
          <p >&copy; 9stack Media Group </p>
          <p className="hidden lg:flex">Imprint</p>
          <p className="hidden lg:flex"><Link href={""}>Privacy Policy</Link></p>
        </div>
        <div className="lg:hidden flex text-[22px] items-center justify-between gap-4">
        <p>En</p>
        <p>Imprint</p>
        <p><Link href={""}>Privacy Policy</Link></p>

        </div>
        <div className="flex justify-between gap-4">
          <FaInstagram size={45} className="!min-w-[40px] !h-auto border-2 border-blue-500 rounded-full !p-2"/>
          <FaLinkedin size={45} className="!min-w-[40px] !h-auto border-2 border-blue-500 rounded-full !p-2"/>
          <FaFacebook size={45} className="!min-w-[40px] !h-auto border-2 border-blue-500 rounded-full !p-2"/>
          <FaTwitter size={45} className="!min-w-[40px] !h-auto border-2 border-blue-500 rounded-full !p-2"/>
        </div>
        <p className="text-[18px] lg:hidden">Relentless focus on the people behind the products.</p>
        </div>
        </div>
        {/* <p>&copy; {new Date().getFullYear()} 9stack. All rights reserved.</p> */}
      </div>

    </footer>
  )
}
