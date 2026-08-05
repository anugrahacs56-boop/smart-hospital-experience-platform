function AIAssistant() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto bg-blue-700 text-white rounded-2xl p-10 text-center shadow-xl">
        <h2 className="text-4xl font-bold mb-4">
          🤖 AI Hospital Assistant
        </h2>

        <p className="text-lg mb-8">
          Ask questions about hospital services, departments, appointments,
          and indoor navigation.
        </p>

        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Ask me anything..."
            className="flex-1 p-4 rounded-lg text-black"
          />

          <button className="bg-white text-blue-700 font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition">
            Ask AI
          </button>
        </div>

        <div className="mt-8 bg-white text-gray-700 rounded-lg p-6 text-left">
          <h3 className="font-bold text-blue-700 mb-2">
            Sample Questions
          </h3>

          <ul className="space-y-2">
            <li>📍 Where is the Radiology Department?</li>
            <li>🩺 How can I book an appointment?</li>
            <li>💊 Where is the Pharmacy?</li>
            <li>🚑 Where is the Emergency Department?</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AIAssistant;