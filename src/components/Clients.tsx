// components/Clients.tsx

import Link from "next/link"
import Image from "next/image"

interface Clients{
  id: string;
  name: string;
  logo: string;
  linkAddress: string;
}

interface Props{
  clients?: Clients[];
}

const clientsHardcoded: Clients[] = [
  {
    id:"1",
    name: "Redbull", 
    logo: "/Red Bull Logo.svg",
    linkAddress: "#"
  },
  {
    id:"2",
    name: "Stadt Wien", 
    logo: "/Stadt Wien Logo.svg",
    linkAddress: "#"
  },
  {
    id:"3",
    name: "Swiss Post", 
    logo: "/Swiss Post Logo.svg",
    linkAddress: "#"
  },
  {
    id:"4",
    name: "Ista", 
    logo: "/ista Logo.svg",
    linkAddress: "#"
  },
  {
    id:"5",
    name: "Karlsberg", 
    logo: "/Karlsberg Logo.svg",
    linkAddress: "#"
  },
  {
    id:"6",
    name: "Energie Steiermark", 
    logo: "/Energie Steiermark Logo.svg",
    linkAddress: "#"
  },
  {
    id:"7",
    name: "Anyline", 
    logo: "/Anyline Logo.svg",
    linkAddress: "#"
  },
  {
    id:"8",
    name: "OMV", 
    logo: "/OMV Logo.svg",
    linkAddress: "#"
  },
  {
    id:"9",
    name: "Zubling Strabag", 
    logo: "/Zubling Strabag Logo.svg",
    linkAddress: "#"
  },
  {
    id:"10",
    name: "Mauthause Komitte Oesterreich", 
    logo: "/Mauthause Komitte Oesterreich Logo.svg",
    linkAddress: "#"
  },
]

export const Clients: React.FC<Props> = ({clients = clientsHardcoded}) => {
  // list of logos or names

  return (
    <section className="bg-[#111111] mx-auto text-white !px-[5%] !py-24 lg:border-b lg:border-gray-600">
      <h2 className="text-2xl text-center font-semibold !mb-20 !mt-4">Our Clients</h2>
      {/* Logo grid */}
      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 justify-center items-center gap-7 !pb-[40px]">
        {clients.map(client => {
          return <li key={client.id}>
            <Link className="flex justify-center" href={client.linkAddress}>
              <Image src={client.logo} alt={""} loading="lazy" width={160} height={160} className="!w-auto !h-auto" />
            </Link>
          </li>
        })}
      </ul>

    </section>
  )
}
