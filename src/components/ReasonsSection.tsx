// components/NineReasons.tsx
import Image from "next/image"

const listingsData = [
  {
    id: 1,
    title: "",
    description: <p className="font-bold text-black">Our deep technical capabilities <span className="font-normal text-black">allow us to deliver projects on a broad spectrum of problem domains.</span></p>,
    image: "/img1.png",
  },
  {
    id: 2,
    title: "",
    description: <p className="font-bold text-black">Outstanding UI/UX designers<span className="font-normal text-black"> who are able to create valuable and easy to use products, for real humans..</span></p>,
    image: "/img2.png",
  },
  {
    id: 3,
    title: "",
    description: <p className="font-bold text-black"><span className="font-normal text-black">We are uncomplicated and flexible on formality, but unrelenting on</span> good process.</p>,
    image: "/img3.png",
  },
  {
    id: 4,
    title: "We are big-picture thinkers",
    description: <p className="font-bold text-black"><span className="font-normal text-black">We are</span> big-picture thinkers <span className="font-normal text-black">and we focus our energy on how to bring the most value to you and your clients..</span></p>,
    image: "/img4.png",
  },
  {
    id: 5,
    title: "We have successfully executed large and small projects",
    description: <p className="font-bold text-black"><span className="font-normal text-black">We have</span> successfully executed large and small projects <span className="font-normal text-black">for startups, enterprises and government, time and time again.</span></p>,
     image: "/img5.png",
  },
  {
    id: 6,
    title: "High security and data privacy standards",
    description: <p className="font-bold text-black">High security and data privacy standards<span className="font-normal text-black"> to provide compliance with GDPR/HIPAA/PCI DSS.</span></p>,
     image: "/img6.png",
  },
   {
    id: 7,
    title: "We offer you 3 offices in 2 countries",
    description: <p className="font-bold text-black"><span className="font-normal text-black">We offer you</span> 3 offices<span className="font-normal text-black"> in </span> 2 countries <span className="font-normal text-black">and </span>9 languages<span className="font-normal text-black"> to pick form.</span></p>,
     image: "/img7.png",
  },
  {
    id: 8,
    title: "When you are part of 9Y, you belong to the team.",
    description: <p className="font-bold text-black"><span className="font-normal text-black">When you are part of 9Y, you</span> belong<span className="font-normal text-black"> to the team. Teamwork makes the dream work.</span></p>,
     image: "/img8.png",
  },
  {
    id: 9,
    title: "Business consulting",
    description: <p className="font-bold text-black">Business consulting <span className="font-normal text-black">to help you build the best product for your customers.</span></p>,
     image: "/img9.png",
  },
];

export const ReasonsSection = () => {
  // prepare list of reasons

  return (
    <section className="mx-auto bg-white !pb-4 lg:!pb-14 !pt-14 !px-[5%]">
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-9 md:gap-24">
        {listingsData.map(data => {
        
          return <li className="flex items-center md:items-start md:flex-col gap-6" key={data.id}>
            <Image src={data.image} alt={"image" + data.id} width={120} height={120} priority className="!w-14 !h-14 md:!w-30 md:!h-30"/>
            <div>
            {data.description}
            </div>
          </li>
        })}
      </ul>
      {/* Render reasons list here */}
    </section>
  )
}
