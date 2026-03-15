import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Calendar, CreditCard, AlertCircle } from "lucide-react";
import api from "../utils/api";
import Button from "../components/ui/Button";
import { PageLoader } from "../components/ui/Spinner";
import {
  formatPrice,
  formatDateForInput,
  calculateDays,
} from "../utils/helpers";
import toast from "react-hot-toast";

const Booking = () => {
  const { bikeId } = useParams();
  const navigate = useNavigate();
  const [bike, setBike] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const today = formatDateForInput(new Date());
  const tomorrow = formatDateForInput(new Date(Date.now() + 86400000));

  const [dates, setDates] = useState({
    startDate: today,
    endDate: tomorrow,
  });

  useEffect(() => {
    fetchBike();
  }, [bikeId]);

  const fetchBike = async () => {
    try {
      const response = await api.get(`/bikes/${bikeId}`);
      setBike(response.data);
    } catch (error) {
      console.error("Failed to fetch bike");
      navigate("/bikes");
    } finally {
      setLoading(false);
    }
  };

  const totalDays = calculateDays(dates.startDate, dates.endDate);
  const totalPrice = bike ? totalDays * bike.pricePerDay : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await api.post("/bookings", {
        bikeId,
        startDate: dates.startDate,
        endDate: dates.endDate,
      });

      toast.success("Booking created! Proceeding to payment...");
      navigate(`/payment/${response.data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <PageLoader />;
  if (!bike) return null;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to={`/bikes/${bikeId}`}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Bike Details
        </Link>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Booking Form */}
          <div className="md:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">
                Complete Your Booking
              </h1>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Date Selection */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Start Date
                    </label>
                    <input
                      type="date"
                      min={today}
                      value={dates.startDate}
                      onChange={(e) =>
                        setDates({ ...dates, startDate: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      End Date
                    </label>
                    <input
                      type="date"
                      min={dates.startDate || today}
                      value={dates.endDate}
                      onChange={(e) =>
                        setDates({ ...dates, endDate: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Duration Info */}
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-blue-700">Rental Duration</span>
                    <span className="font-semibold text-blue-900">
                      {totalDays} {totalDays === 1 ? "day" : "days"}
                    </span>
                  </div>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-amber-700">
                    <p className="font-medium mb-1">Booking Policy</p>
                    <ul className="space-y-1 text-amber-600">
                      <li>• Free cancellation up to 24 hours before pickup</li>
                      <li>• Valid ID required at pickup</li>
                      <li>• Security deposit may be required</li>
                    </ul>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  fullWidth
                  loading={submitting}
                  icon={CreditCard}
                  disabled={bike.status !== "Available"}
                >
                  Proceed to Payment
                </Button>
              </form>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
              <h3 className="font-semibold text-gray-900 mb-4">
                Booking Summary
              </h3>

              {/* Bike Card */}
              <div className="flex gap-4 pb-4 mb-4 border-b border-gray-100">
                <img
                  src={bike.image}
                  alt={bike.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div>
                  <p className="text-sm text-gray-500">{bike.brand}</p>
                  <p className="font-medium text-gray-900">{bike.name}</p>
                  <p className="text-sm text-gray-500">{bike.type}</p>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>
                    {formatPrice(bike.pricePerDay)} × {totalDays} days
                  </span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Service fee</span>
                  <span className="text-emerald-600">Free</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Insurance</span>
                  <span className="text-emerald-600">Included</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-black">
                  {formatPrice(totalPrice)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
