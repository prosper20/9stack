// components/HowWeWork.tsx

interface CoreValue {
  id: number;
  number: string;
  title: string;
  description: string;
}

interface Props{
  data?: CoreValue[];
}

const coreValuesData: CoreValue[] = [
  {
    id: 1,
    number: "01",
    title: "Relentless focus",
    description: "We never relent our insanity to destroy the status-quo in pursuit of innovation. Our way of doing that is to put people first. You can call that our core strategy.",
  },
  {
    id: 2,
    number: "02",
    title: "Teamwork",
    description: "You won't be just our client. We will be one team. Because that's the only way to build powerful applications.",
  },
  {
    id: 3,
    number: "03",
    title: "Transparency",
    description: "We believe that honesty and transparency prevent errors and mistakes and are key for every good relationship.",
  },
];


const HowWeWork: React.FC<Props> = ({data = coreValuesData}) => {
  // describe the process / pipeline

  return (
    <section className="bg-white flex flex-col items-center !py-12 !px-[5%]">
     {data.map(details => {
      return <div key={details.id}>
        <div className="relative top-0 left-0 text-black !mb-24">
          <h1 className="text-[86px] font-extrabold text-gray-200">{details.number}</h1>
          <p className="absolute top-[60px] text-2xl font-bold left-0">{details.title}</p>
          <p className="!mt-[-20px] max-w-3xl">{details.description}</p>
        </div>
      </div>

     })}
    </section>
  )
}

export default HowWeWork