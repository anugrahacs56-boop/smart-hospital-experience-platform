import hospital from "../assets/hospital.jpg";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-8 flex flex-col-reverse lg:flex-row items-center gap-12">

        {/* Left Side */}
        <div className="lg:w-1/2">
          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
            🏥 Smart Hospital Experience Platform
          </span>

          <h1 className="text-5xl lg:text-6xl font-bold mt-6 leading-tight">
            Your Health,
            <span className="text-blue-700"> Our Priority</span>
          </h1>

          <p className="text-gray-600 text-lg mt-6">
            Experience AI-powered hospital navigation, easy appointment
            booking, and world-class healthcare services—all in one platform.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition">
              Book Appointment
            </button>

            <button className="border-2 border-blue-700 text-blue-700 px-6 py-3 rounded-lg hover:bg-blue-700 hover:text-white transition">
              Explore Services
            </button>
          </div>

          <div className="flex gap-8 mt-10">
            <div>
              <h3 className="text-3xl font-bold text-blue-700">100+</h3>
              <p className="text-gray-600">Doctors</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-blue-700">50K+</h3>
              <p className="text-gray-600">Patients</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-blue-700">24/7</h3>
              <p className="text-gray-600">Emergency</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="lg:w-1/2">
          <img
            src={hospital}
            alt="Hospital"
            className="rounded-3xl shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;
