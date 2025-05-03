// components/ContactForm.tsx
export const ContactForm = () => {
  // form logic, state, submission handler

  return (
    <section className="container mx-auto py-12">
      <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
      <form className="space-y-4">
        {/* Basic input fields */}
        <input type="text" placeholder="Name" className="w-full p-2 border" />
        <input type="email" placeholder="Email" className="w-full p-2 border" />
        <textarea placeholder="Message" className="w-full p-2 border" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2">Send</button>
      </form>
    </section>
  )
}
