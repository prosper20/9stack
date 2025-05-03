// components/Hero.tsx
type HeroProps = {
  title: string
  image?: string
  align?: 'left' | 'center' | 'right'
}

export const Hero = ({ title, image, align = 'center' }: HeroProps) => {
  const baseStyle = {
    backgroundColor: '#0b0c0d', // always set a fallback color
    color: 'white',
    padding: '6rem 1.5rem',
    overflow: 'hidden',
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    ...(image && {
      backgroundImage: `url(${image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }),
  }

  return (
    <section style={baseStyle}>
      <div className={`container mx-auto text-${align}`}>
        <h1 className="text-4xl font-bold">{title}</h1>
      </div>
    </section>
  )
}



// // components/Hero.tsx
// type HeroProps = {
//   title: string
//   image?: string
//   align?: 'left' | 'center' | 'right'
// }

// export const Hero = ({ title, image, align = 'center' }: HeroProps) => {
//   // initialization or logic here

//   return (
//     <section
//       // className={`bg-cover bg-center py-16 ${image ? `bg-[url('${image}')]` : 'bg-gray-100'}`}
//       className={`bg-cover bg-center py-16  'bg-gray-100'`}
//     >
//       <div className={`container mx-auto text-${align}`}>
//         <h1 className="text-4xl font-bold text-white">{title}</h1>
//       </div>
//     </section>
//   )
// }
