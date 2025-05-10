import React, { Fragment } from "react";
import { Cta1 } from "./CallToAction";
import { decoratedFullstop } from "@/utils/utils";

interface Services{
  title: string;
  description: string;
  tags: string[];
}

const services: Services[] = [
  {
    title: "Web",
    description: "Web front-end is a combination of UI/UX design and engineering. In other words, front-end brings design to life with HTML, CSS and JavaScript. It is what users see on their screens. It is what you see right now.",
    tags: ["ReactJS", "HTML/CSS", "JavaScriptES6", "Redux", "VueJS"]
  },
  {
    title: "Back-end",
    description: "Back-end is the backbone of every application. It is responsible for bringing an application to life, collecting data and talking to servers. That's why we grant every wish from our backend wizard, Bernd.",
    tags: ["Docker", "AmazonWebServices", "RubyonRails", "NodeJS", "SpringBoot-Kotlin"]
  },
  {
    title: "Mobile Engineering",
    description: "We are experts in iOS and Android development. More than 100 projects give us the right to call ourselves that. Although there are around 8 mobile operating systems in the world, we concentrate only on iOS and Android. After all, they take over 95% of the market share.",
    tags: ["Native-Android", "NativeIOS", "NDK", "ReactNative", "Flutter", "Felgo", "Java", "Kotlin", "Swift"]
  },
  {
    title: "Team as a Service",
    description: "We leverage our global talent network, and expedite the hiring process, reducing time-to-hire significantly. Our model leverages geographical price arbitrage, offering you top talent at competitive rates. We think of this as long-term partnerships where we provide top-tier talent and become part of your product story. Often times this includes tailored recruiting, to ensure candidates not only meet technical requirements but also share your company's values and culture.",
    tags: ["Team Building", "Staff Augmentation", "Custom Recruiting", "Long Term", "Partnership"]
  },
  // New services from the image
  {
    title: "UI Design",
    description: "User Interface (UI) is more than just colors, shapes and position. It makes an application good or bad. It has to be simple, smart and pleasant. Without a good UI, good UX won't happen. Or as Martin LeBlanc said: „A user interface is like a joke. If you have to explain it, it is not good.",
    tags: ["User Interface Design", "Interaction Design", "Motion Design", "Art Direction"]
  },
  {
    title: "UX Design & Conceptualization",
    description: "User Experience (UX) defines product interaction. Only by understanding the customer's world good design happens. Being scientific, not making stuff up and keeping an eye on simplicity are our core practices to come up with fresh, familiar and great user experience.",
    tags: ["Content Strategy", "User Research", "Prototyping", "Solution Validation"]
  },
  {
    title: "DevOps",
    description: "We love DevOps because it means better collaboration between development & operations. It shortens the development cycle and therefore provides faster time to market, better quality and more frequent releases.",
    tags: ["AWS", "Firebase", "Compose", "Docker", "Kubernetes", "Chef", "CircleCI", "Fastlane", "Jenkins", "Sentry"]
  }
];

interface TagProps{
  text: string
}

const Tag: React.FC<TagProps>= ({ text }) => {
  return (
    <span className="inline-flex items-center">
      <span className="text-gray-400 mr-1">#</span>
      <span className="text-gray-300">{text}</span>
     {decoratedFullstop('!ml-2 w-1 h-1')}
    </span>
  );
};

interface ServicesProps{
  data?: Services[];
}


const ServiceDetails: React.FC<ServicesProps> = ({data = services}) => {
  return <section className=" bg-black text-white !py-8 !pb-[90px] !px-[5%]">
    <div className="flex flex-col items-center !space-y-16 w-fit !mx-auto">
      <section className="!space-y-4">
        {data.map((service, index) => (
      <Fragment key={index}>
        <div className="!mb-20">
        <div className="flex">
          <h2 className="md:text-3xl text-xl text-wrap font-bold">
            {service.title}<span className="text-blue-500 rounded-full text-4xl">.</span>
          </h2>
         
        </div>
          <p className="text-gray-300 md:max-w-3xl text-wrap !mb-10">
              {service.description}
            </p>
            <div className="border-t border-gray-700 w-24 mt-6 !mb-7"></div>
            <div className="flex flex-wrap gap-3">
              {service.tags.map((tag, index) => (
                <Tag key={index} text={tag} />
              ))}
            </div>
            </div>
            </Fragment>
        ))}
      </section>
      <div className="flex justify-center">
     <Cta1 link={""} text={"Get the capabilities PDF"} className="!px-4 !py-2 !text-[12px] "/>
      </div>

    </div>
  </section>
}

export default ServiceDetails