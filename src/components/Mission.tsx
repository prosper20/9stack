// components/Mission.tsx

import { Cta1 } from "./CallToAction";

interface MissionProps{
  data?: string[];
  button?: boolean;
  className?: string;
  props?:  React.CSSProperties;
  isHomePage?: boolean;
}

const mission: string[] = [ 
  "Our mission at 9stack is to advance the state-of-the-art of building digital products",
  "Our way of doing that, is to put people first. You can call that our core strategy. Almost any decision we make, can be traced back to this belief that if you put people first – and build a place where the best people want to work - good things happen. This belief drives most of our policies. One example of many is our commitment to transparency including publishing our playbook open for the world. We summarise this belief by saying that we put „relentless focus on the people behind the products“. This is what defines us and we think also sets us apart."]

export const Mission: React.FC<MissionProps> = ({button, className, props, isHomePage, data = mission}) => {
  // fetch or define mission content
  

  return (
    <section className={`bg-white flex justify-center mx-auto  ${isHomePage ? "!py-[70px] md:!py-[130px]" : "!py-[30px] md:!py-[50px]"}`}>
      <div className={`flex flex-col md:flex-row gap-4 md:gap-16 ${className}`}>
        <h1 style={props} className="md:!basis-[40%] max-w-[500px] text-[20px] md:text-[30px] text-black font-bold">{data[0]}</h1>
        <div className="md:!basis-[60%] text-black leading-[33px]">
        <p >{data[1]}</p>
      {button && <Cta1 light link={"/why-us#contact"} text={"Let's talk"} className="!px-4 !py-1 !mt-[50px] hover:!text-white"></Cta1>}
        </div>
      </div>

    </section>
  )
}
