function Services() {
  const services = [
    {
      title: "General Consultation",
      icon: "🩺",
      description: "Consult experienced doctors for your health needs.",
    },
    {
      title: "Emergency Care",
      icon: "🚑",
      description: "24/7 emergency medical services.",
    },
    {
      title: "Cardiology",
      icon: "❤️",
      description: "Comprehensive heart care and treatment.",
    },
    {
      title: "Neurology",
      icon: "🧠",
      description: "Expert care for brain and nervous system disorders.",
    },
    {
      title: "Orthopedics",
      icon: "🦴",
      description: "Treatment for bones, joints, and muscles.",
    },
    {
      title: "Pediatrics",
      icon: "👶",
      description: "Specialized healthcare services for children.",
    },
    {
      title: "Gynecology",
      icon: "🤰",
      description: "Complete women's healthcare services.",
    },
    {
      title: "Radiology",
      icon: "🩻",
      description: "Advanced X-Ray, CT Scan, MRI, and Ultrasound.",
    },
    {
      title: "Laboratory",
      icon: "🧪",
      description: "Fast and accurate diagnostic testing.",
    },
    {
      title: "Pharmacy",
      icon: "💊",
      description: "24/7 pharmacy with quality medicines.",
    },
    {
      title: "ICU & Critical Care",
      icon: "🏥",
      description: "Advanced intensive care for critical patients.",
    },
    {
      title: "Ambulance Service",
      icon: "🚨",
      description: "Quick emergency transportation available 24/7.",
    },
    {
      title: "Blood Bank",
      icon: "🩸",
      description: "Safe blood collection and transfusion services.",
    },
    {
      title: "Physiotherapy",
      icon: "🧘",
      description: "Rehabilitation and physical therapy services.",
    },
    {
      title: "Dental Care",
      icon: "🦷",
      description: "Complete dental checkups and treatments.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <h2 className="text-4xl font-bold text-center text-blue-700 mb-12">
        Our Services
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300"
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h3 className="text-2xl font-semibold mb-3">
              {service.title}
            </h3>
            <p className="text-gray-600">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;