import { Link } from "react-router-dom";
import { Star, MapPin } from "lucide-react";
import {
  formatPrice,
  getBikeTypeEmoji,
  getStatusColor,
} from "../utils/helpers";

const BikeCard = ({ bike }) => {
  const isAvailable = bike.status === "Available";

  return (
    <Link
      to={`/bikes/${bike._id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 card-hover border border-gray-100"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={bike.image}
          alt={bike.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Type Badge */}
        <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700 flex items-center gap-1.5">
          <span>{getBikeTypeEmoji(bike.type)}</span>
          {bike.type}
        </div>

        {/* Status Badge */}
        <div
          className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-medium ${getStatusColor(
            bike.status
          )}`}
        >
          {bike.status}
        </div>

        {/* Overlay on hover - simplified */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Quick View Button */}
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
          <span className="block w-full py-2.5 bg-white text-gray-900 text-center font-medium rounded-xl">
            View Details
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Brand & Rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500 font-medium">
            {bike.brand}
          </span>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{bike.rating}</span>
            <span className="text-sm text-gray-400">({bike.totalRentals})</span>
          </div>
        </div>

        {/* Name */}
        <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
          {bike.name}
        </h3>

        {/* Specs */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <span>{bike.specs?.gears}</span>
          <span>•</span>
          <span>{bike.specs?.frameSize}</span>
          <span>•</span>
          <span>{bike.specs?.color}</span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between pt-4 border-t border-gray-100">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              {formatPrice(bike.pricePerDay)}
            </span>
            <span className="text-gray-500 text-sm"> /day</span>
          </div>
          <div className="text-right">
            <span className="text-gray-500 text-sm">
              {formatPrice(bike.pricePerHour)}/hr
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BikeCard;
