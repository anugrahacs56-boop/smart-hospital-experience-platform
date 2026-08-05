function Departments() {
  const departments = [
    "🩺 OPD",
    "🚑 Emergency",
    "🩻 Radiology",
    "🧪 Laboratory",
    "💊 Pharmacy",
    "❤️ Cardiology",
    "🧠 Neurology",
    "🦴 Orthopedics",
    "👶 Pediatrics",
    "🤰 Gynecology",
    "🏥 ICU",
    "🩸 Blood Bank",
    "🍽️ Canteen",
    "🚗 Parking",
    "💳 Billing",
    "🚻 Restrooms",
  ];

  return (
    <section className="py-20 bg-white">
      <h2 className="text-4xl font-bold text-center text-blue-700 mb-12">
        Hospital Departments
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 px-8">
        {departments.map((department, index) => (
          <div
            key={index}
            className="bg-blue-50 p-6 rounded-xl text-center font-semibold shadow-md hover:bg-blue-600 hover:text-white transition duration-300 cursor-pointer"
          >
            {department}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Departments;