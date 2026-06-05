import Navbar from "../components/Navbar";

const MainLayout = ({ children }) => {
  return (
    <div className="bg-black min-h-screen text-white">

      <Navbar />

      {children}

    </div>
  );
};

export default MainLayout;