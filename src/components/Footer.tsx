// components/Footer.tsx
export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} 9stack. All rights reserved.</p>
      </div>
    </footer>
  )
}
