function Testimonials() {
  const testimonials = [
    {
      name: "John Mathew",
      feedback:
        "Excellent doctors and very friendly staff. The appointment process was smooth.",
    },
    {
      name: "Anjali Nair",
      feedback:
        "Clean hospital with advanced facilities. Highly recommended!",
    },
    {
      name: "Rahul Kumar",
      feedback:
        "Emergency care was fast and professional. Thank you for your support.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <h2 className="text-4xl font-bold text-center text-blue-700 mb-12">
        What Our Patients Say
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-lg"
          >
            <div className="text-yellow-500 text-2xl mb-3">
              ⭐⭐⭐⭐⭐
            </div>

            <p className="text-gray-600 italic">
              "{item.feedback}"
            </p>

            <h3 className="mt-5 font-bold text-blue-700">
              - {item.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;