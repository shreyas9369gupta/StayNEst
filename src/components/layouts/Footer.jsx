import { Link } from "react-router-dom";
import { FaHotel, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer(){
    return(
        <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-900 text-gray-300 mt-10">
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4">
                <div>
                    <div className="flex items-center gap-2 text-xl font-bold text-white">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-pink-500 to-blue-600 text-white">
                            <FaHotel />
                        </span>
                        StayNEst
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-gray-400">
                        Experience luxury stays, premium resorts, and unforgettable vacations across India and beyond. Book your dream hotel.
                    </p>
                </div>

                <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
                   <ul className="mt-4 space-y-2 text-sm">
    <li>
        <Link to="/" className="hover:text-cyan-400">Home</Link>
    </li>
    <li>
        <Link to="/" className="hover:text-cyan-400">Hotels</Link>
    </li>
    <li>
        <Link to="/" className="hover:text-cyan-400">Destinations</Link>
    </li>
    <li>
        <Link to="/" className="hover:text-cyan-400">About</Link>
    </li>
    <li>
        <Link to="/" className="hover:text-cyan-400">Contact</Link>
    </li>
</ul>
                </div>

                <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
                    <ul className="mt-4 space-y-2 text-sm text-gray-400">
                        <li>support@staynest.com</li>
                        <li>+91 9888888888</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Follow Us</h3>
                    <div className="mt-4 flex gap-3">
                        <a href="#" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 transition-colors hover:bg-pink-600 hover:text-white">
                            <FaFacebookF />
                        </a>
                        <a href="#" aria-label="Twitter" className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 transition-colors hover:bg-blue-600 hover:text-white">
                            <FaTwitter />
                        </a>
                        <a href="#" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 transition-colors hover:bg-blue-600 hover:text-white">
                            <FaInstagram />
                        </a>
                    </div>
                </div>
            </div>
<div className="border-t border-gray-700 py-8 text-center">
    <h3 className="text-xl font-bold text-white">
        Subscribe to our Newsletter
    </h3>
    <p className="mt-2 text-gray-400">
        Get exclusive hotel deals and travel updates.
    </p>

    <div className="mt-5 flex justify-center gap-3">
        <input
            type="email"
            placeholder="Enter your email"
            className="rounded-full px-5 py-3 text-black w-72"
        />

        <button className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white hover:scale-105 transition">
            Subscribe
        </button>
    </div>
</div>
            <div className="border-t border-gray-800 py-6 text-center text-sm text-gray-500">
                &copy; 2026 StayNest. Crafted with ❤️ using React & Tailwind CSS.
            </div>
        </footer>
    );
}
export default Footer;