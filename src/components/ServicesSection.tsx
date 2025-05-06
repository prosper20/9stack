import OurServicesCircle from "./OurServicesCircle"
import Image from "next/image"

interface Item {
  id: string | number;
  name: string;
  image: string;    // URL or image path
  details: string;
}

const items: Item[] = [
  {
    id: 1,
    name: "Web Development & Design",
    image: "/Web Development & Design Icon.svg",
    details: "Anything from a simple portfolio website to a fintech platform, you name it, we’ve done it. It’s not about how difficult it is to build, rather about the value created. We love working on products that tell stories and make a difference. If that requires hardcore software engineering, great. If an intuitive user experience is key, even better.",
  },
  {
    id: 2,
    name: "App Engineering",
    image: "/App Engineering Icon.svg",
    details: "We love mobile. Whether native iOS, Android, or a mobile app built on web technologies, we’ve been building mobile applications before Steve Jobs came up with the iPhone. Well, not quite, but almost. That’s why we claim to be the best mobile agency in Vienna.",
  },
  {
    id: 3,
    name: "Teams-as-a-Service",
    image: "/ux_ui_design_icon.svg fill.svg",
    details: "Custom recruiting for lasting success: we tailor every step of the hiring process to fit your needs. From the initial screening to final placement, we ensure candidates not only meet technical requirements but also share your company’s values and culture. Leveraging a global talent network, we expedite the hiring process, reducing time-to-hire significantly.",
  },
];


// components/ServicesSection.tsx
export const ServicesSection = () => {
  // highlight key services

  return (
    <section className="mx-auto !px-[5%] bg-white !pt-[40px] lg:!pt-[40px] xl:!pt-[130px]  py-12">
      <div className="flex xl:hidden justify-center items-center !mb-28">
        <OurServicesCircle className={"flex !w-[400px] !h-[400px]  md:!w-[500px] md:!h-[500px]"} />
      </div>
      {/* Cards or icons of services */}
      <div className="flex flex-col relative xl:items-end !mt-[-30px]">
      {items.map((item, index) => {
        let Icon = item.image
        if(index % 2 !== 0){
          return <div className="flex gap-4 xl:!ml-[40px] !mb-[108px] xl:w-[72%] !z-50 items-start" key={item.id}>
            <OurServicesCircle className={"w-[550px] h-[550px] !-z-50 xl:flex hidden absolute top-[200px] !mr-[60%] translate-x-[-65%] translate-y-[-30%]"} />
          <Image width={90} height={90} src={item.image} alt={""}/>
          <div className="w-[100%]">
            <h1 className="text-[38px] text-black font-bold !mb-2">{item.name}<span className=" !text-[6px] !px-[3px] bg-blue-500 !ml-[1px] !mt-[64px] rounded-full"></span></h1>
            <p className="text-[17px] text-gray-600 leading-[28px]">{item.details}</p>
          </div>
        </div>
        }
        return <div className="flex gap-6 !mb-[108px] xl:w-[79%] !z-50 !items-start" key={item.id}>
          <Image width={80} height={80} src={item.image} alt={""}/>
          <div className="xl:w-[75%]">
            <h1 className="text-[38px] text-black font-bold !mb-2 ">{item.name}<span className=" !text-[6px] !px-[3px] bg-blue-500 !ml-[1px] !mt-[64px] rounded-full"></span></h1>
            <p className="text-[17px] text-gray-600 leading-[28px]">{item.details}</p>
          </div>
        </div>
      })}
      </div>
    </section>
  )
}
