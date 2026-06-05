const Features = () => {
  return (
    <section className="bg-black text-white py-24 px-8">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Powerful AI Features
        </h2>

        <p className="text-gray-400 text-center mt-4 text-lg">
          Automate repository analysis and AI workflows.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">

          <div className="border border-gray-800 rounded-2xl p-8 bg-[#111]">
            <h3 className="text-2xl font-semibold">
              Repo Scanning
            </h3>

            <p className="text-gray-400 mt-4">
              Scan package.json files and analyze dependencies automatically.
            </p>
          </div>

          <div className="border border-gray-800 rounded-2xl p-8 bg-[#111]">
            <h3 className="text-2xl font-semibold">
              AI Suggestions
            </h3>

            <p className="text-gray-400 mt-4">
              Generate smart AI recommendations for your repositories.
            </p>
          </div>

          <div className="border border-gray-800 rounded-2xl p-8 bg-[#111]">
            <h3 className="text-2xl font-semibold">
              Queue Workers
            </h3>

            <p className="text-gray-400 mt-4">
              Process repository scans in the background using BullMQ.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Features;