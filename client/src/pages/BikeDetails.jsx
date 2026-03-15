import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ArrowLeft,
  Star,
  Shield,
  Clock,
  Zap,
  Calendar,
  ChevronRight,
  Check,
} from "lucide-react";
import api from "../utils/api";
import Button from "../components/ui/Button";
import { PageLoader } from "../components/ui/Spinner";
import {
  formatPrice,
  getBikeTypeEmoji,
  getStatusColor,
} from "../utils/helpers";

const BikeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [bike, setBike] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBike();
  }, [id]);

  const fetchBike = async () => {
    try {
      const response = await api.get(`/bikes/${id}`);
      setBike(response.data);
    } catch (error) {
      console.error("Failed to fetch bike");
      navigate("/bikes");
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    navigate(`/book/${id}`);
  };

  if (loading) return <PageLoader />;
  if (!bike) return null;

  const features = [
    { icon: Shield, label: "Fully Insured", desc: "Comprehensive coverage" },
    { icon: Clock, label: "Flexible Duration", desc: "Hourly or daily" },
    { icon: Zap, label: "Well Maintained", desc: "Regular servicing" },
  ];

  return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/bikes"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Bikes
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-white shadow-lg">
              <img
                src={bike.image}
                alt={bike.name}
                className="w-full h-full object-cover"
              />
              <div
                className={`absolute top-4 right-4 px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(
                  bike.status
                )}`}
              >
                {bike.status}
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-4 text-center shadow-sm"
                >
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <feature.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="font-medium text-gray-900 text-sm">
                    {feature.label}
                  </p>
                  <p className="text-gray-500 text-xs">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div>
            {/* Brand & Type */}
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
                {bike.brand}
              </span>
              <span className="px-3 py-1 bg-purple-100 rounded-full text-sm font-medium text-purple-700 flex items-center gap-1">
                {getBikeTypeEmoji(bike.type)} {bike.type}
              </span>
            </div>

            {/* Name & Rating */}
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {bike.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{bike.rating}</span>
                <span className="text-gray-500">
                  ({bike.totalRentals} rentals)
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {bike.description ||
                "Experience the thrill of cycling with this premium bike. Perfect for both beginners and experienced riders."}
            </p>

            {/* Specs */}
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">
                Specifications
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Gears</span>
                  <span className="font-medium">{bike.specs?.gears}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Frame Size</span>
                  <span className="font-medium">{bike.specs?.frameSize}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Color</span>
                  <span className="font-medium">{bike.specs?.color}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-500">Weight</span>
                  <span className="font-medium">{bike.specs?.weight}</span>
                </div>
              </div>
            </div>

            {/* Pricing Card */}
            <div className="bg-black rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Per Day</p>
                  <p className="text-4xl font-bold">
                    {formatPrice(bike.pricePerDay)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-blue-100 text-sm mb-1">Per Hour</p>
                  <p className="text-2xl font-semibold">
                    {formatPrice(bike.pricePerHour)}
                  </p>
                </div>
              </div>

              <Button
                variant="secondary"
                size="xl"
                fullWidth
                icon={Calendar}
                onClick={handleBookNow}
                disabled={bike.status !== "Available"}
              >
                {bike.status === "Available" ? "Book Now" : "Not Available"}
              </Button>

              {bike.status !== "Available" && (
                <p className="text-center text-blue-100 text-sm mt-3">
                  This bike is currently {bike.status.toLowerCase()}
                </p>
              )}
            </div>

            {/* Included */}
            <div className="mt-6 bg-emerald-50 rounded-2xl p-6">
              <h4 className="font-semibold text-emerald-900 mb-3">
                What's Included
              </h4>
              <ul className="space-y-2">
                {["Helmet", "Lock", "Basic toolkit", "Safety lights"].map(
                  (item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-emerald-700"
                    >
                      <Check className="w-4 h-4" />
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BikeDetails;
