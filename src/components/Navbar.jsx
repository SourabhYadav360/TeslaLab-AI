import { Link }
    from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800 bg-black text-white">

            <h1 className="text-2xl font-bold">
                TeslaLab AI
            </h1>

            <div className="flex gap-6">

                <Link to="/">
                    Features
                </Link>

                <Link to="/pricing">
                    Pricing
                </Link>

                <Link to="/login">
                    Login
                </Link>

                <Link to="/register">
                    Register
                </Link>

                <Link to="/repositories">
                    Repositories
                </Link>

            </div>

        </nav>
    );
};

export default Navbar;