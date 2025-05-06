import Image from 'next/image'
import Link from 'next/link'
import { JSX } from 'react'

type Project = {
  name: string
  logo: string
  image: string
  services: string[]
}

interface Props{
  projectsCompleted?: Project[];
}

const projects: Project[] = [
  {
    name: "wegfinder",
    logo: "/globe.svg",
    image: "/Link.svg",
    services: ["UX Conception", "Interface Design", "Web Frontend Development"]
  },
  {
    name: "medtrackr",
    logo: "/globe.svg",
    image: "/Link 2.svg",
    services: ["Product Strategy", "UI/UX Design", "React Development"]
  },
  {
    name: "finote",
    logo: "/globe.svg",
    image: "/Link.svg",
    services: ["UX Research", "Visual Design", "Fullstack Development"]
  },
  {
    name: "learnio",
    logo: "/globe.svg",
    image: "/Link 2.svg",
    services: ["User Flow Design", "Component Design", "Next.js Development"]
  },
  {
    name: "tripmix",
    logo: "/globe.svg",
    image: "/Link.svg",
    services: ["Branding", "UI Kit Creation", "Frontend Architecture"]
  },
  {
    name: "learnio",
    logo: "/globe.svg",
    image: "/Link 2.svg",
    services: ["User Flow Design", "Component Design", "Next.js Development"]
  },
  {
    name: "tripmix",
    logo: "/globe.svg",
    image: "/Link.svg",
    services: ["Branding", "UI Kit Creation", "Frontend Architecture"]
  }
]

export const PortfolioSection: React.FC<Props> = ({projectsCompleted = projects}) => {
  return (
    <section className="bg-transparent !px-[5%] py-20 text-white space-y-20">
      {projectsCompleted.reduce((rows: JSX.Element[][], _, i) => {
        if (i % 2 === 0) {
          const first = projects[i]
          const second = projects[i + 1]
          if (second) {
            // Even row index = small left, big right
            rows.push([
              <div key={first.name} className="w-full h-auto flex flex-col justify-start gap-4 !mt-11">
                <div className="flex items-center gap-3">
                  <Image src={first.logo} alt={`${first.name} logo`} width={37} height={37} />
                  <p className="text-lg font-medium">{first.name}</p>
                </div>
                <Link href={'#'}>
                <div className='relative w-fit group'>
                  <Image src={first.image} alt={`${first.name} screenshot`} width={700} height={400} className="!h-auto !w-auto" />
                  <div className="group-hover:bg-black/40 transition-all duration-300 absolute inset-0 z-[9999] flex justify-center items-center">
                    <h1 className="opacity-0 scale-75 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 text-4xl w-[50px] h-[50px] flex justify-center items-center text-center rounded-full bg-blue-500">
                      +
                    </h1>
                  </div>
                </div>
                </Link>
                <div className="text-sm flex-wrap text-gray-300 flex gap-2 sm:gap-5 space-x-3">
                  {first.services.map((s, i) => <span key={i}>{s}</span>)}
                </div>
              </div>,

              <div key={second.name} className="w-full flex flex-col justify-end gap-4">
                <div className="flex items-center gap-3">
                  <Image src={second.logo} alt={`${second.name} logo`} width={37} height={37} />
                  <p className="text-lg font-medium">{second.name}</p>
                </div>
                <Link href={'#'}>
                <div className='relative w-fit group'>
                  <Image src={second.image} alt={`${second.name} screenshot`} width={800} height={500} className="!h-auto !w-auto" />
                  <div className="group-hover:bg-black/40 transition-all duration-300 absolute inset-0 z-[9999] flex justify-center items-center">
                    <h1 className="opacity-0 scale-75 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 text-4xl w-[50px] h-[50px] flex justify-center items-center text-center rounded-full bg-blue-500">
                      +
                    </h1>
                  </div>
                </div>
                </Link>
                <div className="text-sm flex-wrap text-gray-300 flex gap-2 sm:gap-5 space-x-3">
                  {second.services.map((s, i) => <span key={i}>{s}</span>)}
                </div>
              </div>
            ])
          } else {
            // Odd last item (no pair)
            rows.push([
              <div key={first.name} className="w-full md:w-full flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <Image src={first.logo} alt={`${first.name} logo`} width={37} height={37} />
                  <p className="text-lg font-medium">{first.name}</p>
                </div>
                <Link href={'#'}>
                <div className='relative md:w-[45%] group'>
                  <Image src={first.image} alt={`${first.name} screenshot`} width={800} height={500} className="!h-auto" />
                  <div className="group-hover:bg-black/40 transition-all duration-300 absolute inset-0 !z-[50] flex justify-center items-center">
                    <h1 className="opacity-0 scale-75 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 text-4xl w-[50px] h-[50px] flex justify-center items-center text-center rounded-full bg-blue-500">
                      +
                    </h1>
                  </div>
                </div>
                </Link>
                <div className="text-sm flex-wrap text-black flex gap-2 sm:gap-5 space-x-3">
                  {first.services.map((s, i) => <span key={i}>{s}</span>)}
                </div>
              </div>
            ])
          }
        }
        return rows
      }, []).map((row, index) => (
        <div key={index} className="flex flex-col md:flex-row gap-10 !mb-6">
          {index % 2 === 0 ? row : row.reverse()}
        </div>
      ))}
    </section>
  )
}
