
type HeroProps = {
  title: string
  align?: 'left' | 'center' | 'right'
}

export const Hero = ({ title, align = 'center' }: HeroProps) => {
  const baseStyle = {
    backgroundColor: '#0b0c0d',
    color: 'white',
    padding: '6rem 1.5rem',
    overflow: 'hidden',
    minHeight: '75vh',
    display: 'flex',
    alignItems: 'center',
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    ...(title === 'Our Services' && {
      backgroundImage: `url(/images/services-hero.png)`,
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
