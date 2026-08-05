function Appointment() {
  return (
    <section className="py-20 bg-blue-50">
      <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-xl">
        <h2 className="text-4xl font-bold text-center text-blue-700 mb-8">
          Book an Appointment
        </h2>

        <form className="grid gap-6">
          <input
            type="text"
            placeholder="Full Name"
            className="border p-4 rounded-lg"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="border p-4 rounded-lg"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="border p-4 rounded-lg"
          />

          <select className="border p-4 rounded-lg">
            <option>Select Department</option>
            <option>Cardiology</option>
            <option>Neurology</option>
            <option>Orthopedics</option>
            <option>Pediatrics</option>
            <option>Radiology</option>
            <option>Emergency</option>
          </select>

          <input
            type="date"
            className="border p-4 rounded-lg"
          />

          <button
            className="bg-blue-700 text-white py-4 rounded-lg hover:bg-blue-800 transition"
          >
            Book Appointment
          </button>
        </form>
      </div>
    </section>
  );
}

export default Appointment;