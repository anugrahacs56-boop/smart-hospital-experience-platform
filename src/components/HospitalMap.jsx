function HospitalMap() {
  const locations = [
    "🏥 Main Entrance",
    "🩺 OP Consultation",
    "💳 Billing Counter",
    "💊 Pharmacy",
    "🧪 Laboratory",
    "🩻 Radiology",
    "❤️ Cardiology",
    "🧠 Neurology",
    "🏥 ICU",
    "🚑 Emergency",
    "🍽️ Canteen",
    "🚻 Restrooms",
    "🚗 Parking",
    "🛗 Elevator",
    "🪜 Stairs",
    "🕌 Prayer Room",
  ];

  return (
    <section className="py-20 bg-blue-50">
      <h2 className="text-4xl font-bold text-center text-blue-700 mb-4">
        Hospital Navigation Map
      </h2>

      <p className="text-center text-gray-600 mb-10">
        Select a destination to navigate inside the hospital.
      </p>

      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 px-8">
        {locations.map((location, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-xl shadow-md hover:bg-blue-600 hover:text-white transition cursor-pointer text-center font-semibold"
          >
            {location}
          </div>
        ))}
      </div>
    </section>
  );
}

export default HospitalMap;