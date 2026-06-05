const Hero = () => {
  return (
    <section className="min-h-screen bg-black text-white flex flex-col items-center justify-center text-center px-6">

      <h1 className="text-6xl font-bold max-w-4xl leading-tight">
        AI-Powered GitHub Automation Platform
      </h1>

      <p className="mt-6 text-gray-400 max-w-2xl text-lg">
        Connect repositories, analyze dependencies, automate scans, and build with AI.
      </p>

      <button className="mt-8 bg-white text-black px-8 py-4 rounded-xl font-semibold">
        Get Started
      </button>

    </section>
  );
};

export default Hero;