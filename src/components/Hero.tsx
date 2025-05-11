import { highlightLastChar } from '@/utils/utils';
import Image from 'next/image';

type HeroProps = {
  title: string;
  align?: 'left' | 'center' | 'right';
  type?: 'blog' | 'project' | 'services' | 'other';
  date?: string;
  readTime?: string;
};

export const Hero = ({ title, align = 'center', type = 'other', date, readTime }: HeroProps) => {
  //const isServices = title === 'Our Services.';

  const baseStyle = {
  color: 'white',
  margin: '10rem 1.5rem 2rem 1.5rem',

  ...(title === 'Our Services.' && {
    backgroundImage: `url(/images/services-hero.png)`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    margin: '0',
    padding: '320px 0'
  }),
};


  return (
  <section className="relative !h-[45vh] md:!h-[60vh]" style={baseStyle}>
    {/* ✅ Dark overlay only for services image */}
    {title === 'Our Services.' && (
      <div className="absolute inset-0 bg-black/65 z-0 pointer-events-none" />
    )}

    {/* Fixed Background */}
    <div className="fixed top-[130px] left-[4.5%] !right-[4%] w-[90%] h-[73vh] -z-10">
      <Image
        src="/1ada531f4c90297912f5edc095b96bf1aba1b3e2.png"
        alt="Background"
        priority
        fill
      />
    </div>

    {/* Scrollable Content */}
    <div className={`relative !z-40 flex ${type === 'blog' ? `flex-col items-${align} justify-center w-[100%] md:w-[80%]` : `flex-row items-center justify-${align} w-[100%]`} !bg-transparent h-full !px-[2%] md:!px-[7%]`}>
      <h1 className={`${type === 'blog' ? 'text-[8vw] md:text-[4vw]' : 'text-[11vw] md:text-[6vw]'} font-bold text-white leading-[117%] !z-40 transition-opacity duration-300 !mt-[40px] !bg-transparent`}>
        {highlightLastChar(title)}
      </h1>
      {type === 'blog' && date && readTime && (
        <p className="text-muted-foreground text-sm mt-4">
          {date} • {readTime} read
        </p>
      )}
    </div>
  </section>
);

};


// import { highlightLastChar } from '@/utils/utils';
// import Image from 'next/image'

// type HeroProps = {
//   title: string;
//   align?: 'left' | 'center' | 'right';
//   type?: 'blog'   | 'project' | 'services' |'other';
//   date?: string;
//   readTime?: string;
// }

// export const Hero = ({ title, align = 'center', type = 'other', date, readTime}: HeroProps) => {
//   const baseStyle = {
//     color: 'white',
//     margin: '10rem 1.5rem 2rem 1.5rem',
   
//     ...(title === 'Our Services.' && {
//       backgroundImage: `url(/images/services-hero.png)`,
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       margin: '0',
//       padding: '320px 0'
//     }),
//   }
//   return (
//     <section className="relative !h-[45vh] md:!h-[60vh]" style={baseStyle}>
//        {/* Fixed Background */}
//       <div className="fixed top-[130px] left-[4.5%] !right-[4%] w-[90%] h-[73vh] -z-10">
//         <Image
//           src="/1ada531f4c90297912f5edc095b96bf1aba1b3e2.png"
//           alt="Background"
//           priority
//           fill
//         />
//       </div>
//       {/* Scrollable Content */}
//       <div className={`relative !z-40 flex ${type === 'blog' ? `flex-col items-${align} justify-center w-[100%] md:w-[80%]` : `flex-row items-center justify-${align} w-[100%]`} !bg-transparent h-full !px-[2%] md:!px-[7%]`}>
//         <h1 className={`${type === 'blog' ? 'text-[8vw] md:text-[4vw]' : 'text-[11vw] md:text-[6vw]'} font-bold text-white leading-[117%] !z-40 transition-opacity duration-300 !mt-[40px] !bg-transparent`}>
//           {highlightLastChar(title)}
//           {/* <span className="inline-block w-3 md:w-4 h-3 md:h-4 ml-1 bg-blue-500 rounded-full" /> */}
//         </h1>
//         {type === 'blog' && date && readTime && (
//           <p className="text-muted-foreground text-sm mt-4">
//             {date} • {readTime} read
//           </p>
//         )}
//       </div>
//     </section>
//   )
// }


