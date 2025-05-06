
import Image from 'next/image'

type HeroProps = {
  title: string
  align?: 'left' | 'center' | 'right'
}

export const Hero = ({ title, align = 'center' }: HeroProps) => {
  const baseStyle = {
    color: 'white',
    margin: '10rem 1.5rem 2rem 1.5rem',
    overflow: 'hidden',
    height: '60vh',
   
    ...(title === 'Our Services' && {
      backgroundImage: `url(/images/services-hero.png)`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }),
  }

  return (
    <section className="relative w-[96] h-[73vh] overflow-hidden" style={baseStyle} >
       {/* Fixed Background */}
      <div className="fixed top-[130px] left-[4.5%] !right-[4%] w-[90%] h-[73vh] -z-10">
        <Image
          src="/1ada531f4c90297912f5edc095b96bf1aba1b3e2.png" // or the other image
          alt="Background"
          priority
          fill
        />
      </div>
      {/* Scrollable Content */}
      <div className={`relative !z-40 flex items-center w-[100%] justify-${align} !bg-transparent h-full !px-[7%]`}>
        <h1 className={`text-[7vw] font-bold text-white leading-[117%] !z-40 w-full transition-opacity duration-300 !mt-[40px] !bg-transparent`}>
          {title}
          <span className="text-[16px] rounded-full !px-[14px] !py-[6px] !ml-[5px] bg-blue-500" />
        </h1>
      </div>
    </section>
  )
}


