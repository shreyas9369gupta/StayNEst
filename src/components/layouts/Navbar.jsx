import {Link} from "react-router-dom";
import { FaCompass } from "react-icons/fa";
function Navbar(){
    return(
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow-lg border-b border-gray-100">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
                <Link to ="/" className="flex items-center gap-2 text-2xl font-bold text-pink-600 transition-colors hover:text-blue-700">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-r from-pink-500 to-blue-600 text-white">
                        <FaCompass/>
                    </span>
                    StayNEst
                </Link>
                <div className="flex items-center gap-8">
    <Link to="/" className="font-medium text-gray-600 hover:text-cyan-600">
        Home
    </Link>

    <Link to="/" className="font-medium text-gray-600 hover:text-cyan-600">
        Hotels
    </Link>

    <Link to="/" className="font-medium text-gray-600 hover:text-cyan-600">
        Destinations
    </Link>

    <Link to="/" className="font-medium text-gray-600 hover:text-cyan-600">
        About
    </Link>

    <Link to="/" className="font-medium text-gray-600 hover:text-cyan-600">
        Contact
    </Link>

    <button className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2 text-white font-semibold shadow-lg transition-all duration-300 hover:scale-105">
        Login
    </button>
</div>
            </div>
        </nav>
    );
}
export default Navbar;