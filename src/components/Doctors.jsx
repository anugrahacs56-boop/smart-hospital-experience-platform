function Doctors() {
  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist ❤️",
      experience: "15+ Years Experience",
    },
    {
      name: "Dr. Michael Brown",
      specialty: "Neurologist 🧠",
      experience: "12+ Years Experience",
    },
    {
      name: "Dr. Emily Davis",
      specialty: "Orthopedic Surgeon 🦴",
      experience: "10+ Years Experience",
    },
    {
      name: "Dr. David Wilson",
      specialty: "Pediatrician 👶",
      experience: "8+ Years Experience",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <h2 className="text-4xl font-bold text-center text-blue-700 mb-12">
        Meet Our Doctors
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-8">
        {doctors.map((doctor, index) => (
          <div
            key={index}
            className="bg-gray-100 rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition"
          >
            <div className="text-6xl mb-4">👨‍⚕️</div>

            <h3 className="text-xl font-bold">{doctor.name}</h3>

            <p className="text-blue-600 mt-2">
              {doctor.specialty}
            </p>

            <p className="text-gray-600 mt-2">
              {doctor.experience}
            </p>

            <button className="mt-5 bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Doctors;