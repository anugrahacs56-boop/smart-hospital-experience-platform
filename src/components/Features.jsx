function Features() {
  return (
    <section className="py-16 px-8">
      <h2 className="text-4xl font-bold text-center text-blue-800 mb-12">
        Our Features
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
          <h3 className="text-2xl font-bold mb-3">🗺️ Indoor Navigation</h3>
          <p className="text-gray-600">
            Easily find departments, labs, pharmacies and wards inside the hospital.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
          <h3 className="text-2xl font-bold mb-3">🤖 AI Assistant</h3>
          <p className="text-gray-600">
            Ask health-related questions and get instant guidance from our AI assistant.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
          <h3 className="text-2xl font-bold mb-3">📅 Appointment Booking</h3>
          <p className="text-gray-600">
            Book appointments online and reduce waiting time for patients.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Features;