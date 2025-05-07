
import Image from 'next/image'

type HeroProps = {
  title: string;
  align?: 'left' | 'center' | 'right';
  type?: 'blog'   | 'project' | 'services' |'other';
  date?: string;
  readTime?: string;
}

export const Hero = ({ title, align = 'center', type = 'other', date, readTime}: HeroProps) => {
  const baseStyle = {
    color: 'white',
    margin: '10rem 1.5rem 2rem 1.5rem',
   
    ...(title === 'Our Services' && {
      backgroundImage: `url(/images/services-hero.png)`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }),
  }

  return (
    <section className="relative !h-[60vh]" style={baseStyle}>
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
      <div className={`relative !z-40 flex ${type === 'blog' ? `flex-col items-${align} justify-center w-[80%]` : `flex-row items-center justify-${align} w-[100%]`} !bg-transparent h-full !px-[7%]`}>
        <h1 className={`${type === 'blog' ? 'text-[4vw]' : 'text-[6.7vw]'} font-bold text-white leading-[117%] !z-40 transition-opacity duration-300 !mt-[40px] !bg-transparent`}>
          {title}
          <span className="text-[2px] sm:text-[8px] lg:text-[16px] rounded-full !px-[5.5px] lg:!px-[14px] sm:!px-[9px] !py-[4px] !ml-[5px] bg-blue-500"></span>
        </h1>
        {type === 'blog' && date && readTime && (
          <p className="text-muted-foreground text-sm mt-4">
            {date} • {readTime} read
          </p>
        )}
      </div>
    </section>
  )
}


