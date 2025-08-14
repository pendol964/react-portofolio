export default function Contact() {
    return (
      <section id="contact" className="py-20 px-6 bg-gray-100 dark:bg-gray-800">
        <h2 className="text-3xl font-bold text-center mb-6">Contact Me</h2>
        <form className="max-w-md mx-auto space-y-4">
          <input className="w-full p-3 rounded border" placeholder="Name" />
          <input className="w-full p-3 rounded border" placeholder="Email" type="email" />
          <textarea className="w-full p-3 rounded border" placeholder="Message" rows={4} />
          <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
            Send
          </button>
        </form>
      </section>
    )
  }