function Contact() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-8">
        <h2 className="text-4xl font-bold text-center text-blue-700 mb-12">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>

            <p className="mb-4">📍 Kottayam, Kerala, India</p>
            <p className="mb-4">📞 +91 98765 43210</p>
            <p className="mb-4">📧 support@smarthospital.com</p>
            <p>🕒 Open 24 Hours</p>
          </div>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-4 rounded-lg"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-4 rounded-lg"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full border p-4 rounded-lg"
            ></textarea>

            <button className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;