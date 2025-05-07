"use client"
// components/ContactForm.tsx
import Image from 'next/image'
import { Cta2 } from './CallToAction'
import { usePathname } from 'next/navigation'

export const ContactForm = () => {
  // form logic, state, submission handler
  const path = usePathname()
  const isHomePage = path === "/"

  return (
    <section className={`bg-[#111111] mx-auto ${isHomePage ? "" : "!pt-20"} lg:!pt-24 lg:!pb-30 !pb-14 !px-[8%]`}>
      <div className='lg:md:flex gap-4'>
      <h1 className="lg:hidden font-bold text-[26px] !mb-[25px]">Got a project you need help with<span className="text-blue-500">?</span></h1>
        <div className='hidden lg:flex relative !w-[1600px] md:min-w-[350px] !h-[350px] justify-center'>
          <Image src={'/contact-decor.svg'} alt={''} priority fill className='object-cover' />
          <h1 className="absolute top-[20%] left-[13%] font-bold text-[46px] xl:max-w-[560px] min-w-[350px] !pr-[120px]">Got a project you need help with<span className="text-blue-500">?</span></h1>
        </div>

      <div className="xl:!min-w-[500px] !w-full">
      <form action="mailto:kelperanu@gmail.com" method="POST" encType="text/plain" >
        {/* Basic input fields */}
        <p className="font-bold !mb-4">Get a quote or send us some love<span className='text-[24px] text-blue-500'>.</span></p>
        <input type="email" placeholder="Email" className="w-full !px-2 !py-4 border border-gray-600 !mb-[20px]" />
        <textarea placeholder="Your Message..." className="w-full !p-2 border border-gray-600 !h-[300px] !mb-5" />
        <Cta2
        text={'Send'} 
        className={'!py-2 !px-3'} 
        textSize='!text-[14px]'/>
      </form>
      <div className='flex align justify-around gap-3 lg:flex-col xl:flex-row  items-center !mt-16'>
        <div className='flex flex-col md:flex-row justify-center items-center md:gap-5'>
          <h1>Prefer e-mail?</h1>
          <p className='border-b-3 border-b-blue-500'>hello@9stack.com</p>
        </div>
        <div className='flex flex-col md:flex-row justify-center items-center md:gap-5'>
          <h1>or Phone?</h1>
          <p className='border-b-3 border-b-blue-500'>+234 813 281 3835</p>
        </div>
      </div>
      </div>
      </div>
    </section>
  )
}
