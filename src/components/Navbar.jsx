function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <h1 className="text-3xl font-bold text-blue-700">
          🏥 Smart Hospital
        </h1>

        <ul className="hidden md:flex gap-8 font-medium text-gray-700">
          <li className="hover:text-blue-700 cursor-pointer">Home</li>
          <li className="hover:text-blue-700 cursor-pointer">Services</li>
          <li className="hover:text-blue-700 cursor-pointer">Doctors</li>
          <li className="hover:text-blue-700 cursor-pointer">Departments</li>
          <li className="hover:text-blue-700 cursor-pointer">Contact</li>
        </ul>

        <div className="flex gap-3">
          <button className="border border-blue-700 text-blue-700 px-5 py-2 rounded-lg hover:bg-blue-700 hover:text-white transition">
            Login
          </button>

          <button className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition">
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;