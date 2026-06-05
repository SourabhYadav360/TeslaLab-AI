import MainLayout from "../layouts/MainLayout";

const Pricing = () => {
  return (

    <MainLayout>

      <div className="py-24 px-8">

        <h1 className="text-5xl font-bold text-center">
          Pricing Plans
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-7xl mx-auto">

          <div className="border border-gray-800 bg-[#111] p-8 rounded-2xl">

            <h2 className="text-3xl font-bold">
              Starter
            </h2>

            <p className="text-gray-400 mt-4">
              Perfect for beginners.
            </p>

            <h3 className="text-5xl font-bold mt-8">
              $0
            </h3>

          </div>

          <div className="border border-gray-800 bg-[#111] p-8 rounded-2xl">

            <h2 className="text-3xl font-bold">
              Pro
            </h2>

            <p className="text-gray-400 mt-4">
              Advanced AI workflows.
            </p>

            <h3 className="text-5xl font-bold mt-8">
              $29
            </h3>

          </div>

          <div className="border border-gray-800 bg-[#111] p-8 rounded-2xl">

            <h2 className="text-3xl font-bold">
              Enterprise
            </h2>

            <p className="text-gray-400 mt-4">
              Teams and organizations.
            </p>

            <h3 className="text-5xl font-bold mt-8">
              Custom
            </h3>

          </div>

        </div>

      </div>

    </MainLayout>

  );
};

export default Pricing;