import hospital from "../assets/hospital.jpg";

function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8 flex flex-col lg:flex-row items-center gap-12">

        <div className="lg:w-1/2">
          <img
            src={hospital}
            alt="Hospital"
            className="rounded-3xl shadow-2xl"
          />
        </div>

        <div className="lg:w-1/2">
          <h2 className="text-4xl font-bold text-blue-700 mb-6">
            About Our Hospital
          </h2>

          <p className="text-gray-600 text-lg leading-8">
            Smart Hospital Experience Platform is designed to make every
            patient's hospital journey easier. From AI-powered navigation and
            appointment booking to healthcare services, we focus on delivering
            a seamless and stress-free experience.
          </p>

          <div className="grid grid-cols-2 gap-6 mt-8">
            <div className="bg-blue-50 p-5 rounded-xl text-center">
              <h3 className="text-3xl font-bold text-blue-700">100+</h3>
              <p>Expert Doctors</p>
            </div>

            <div className="bg-blue-50 p-5 rounded-xl text-center">
              <h3 className="text-3xl font-bold text-blue-700">50K+</h3>
              <p>Happy Patients</p>
            </div>

            <div className="bg-blue-50 p-5 rounded-xl text-center">
              <h3 className="text-3xl font-bold text-blue-700">20+</h3>
              <p>Departments</p>
            </div>

            <div className="bg-blue-50 p-5 rounded-xl text-center">
              <h3 className="text-3xl font-bold text-blue-700">24/7</h3>
              <p>Emergency Care</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;