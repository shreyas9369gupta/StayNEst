import { Link } from "react-router-dom";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";

function HotelCard({ hotel }) {
  return (
    <Link
      to={`/hotel/${hotel.id}`}
      className="group flex flex-col overflow-hidden rounded-full border border-gray-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-800 group-hover:scale-125"
        />
        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-white shadow-lg">
          <FaStar className="text-amber-400" />
          {hotel.rating}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-1 text-xl font-bold text-gray-900">{hotel.name}</h3>
        <p className="flex items-center gap-1.5 text-sm text-gray-500">
          <FaMapMarkerAlt className="text-emerald-600" />
          {hotel.location}
        </p>
        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            <span className="text-lg font-bold text-red-600">
              ₹{Number(hotel.price).toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-gray-500"> / night</span>
            <button className="mt-5 w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-105">
  Book Now
</button>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default HotelCard;
