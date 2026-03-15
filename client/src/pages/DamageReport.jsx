import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, AlertTriangle, Camera, Send } from "lucide-react";
import api from "../utils/api";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { PageLoader } from "../components/ui/Spinner";
import toast from "react-hot-toast";

const DamageReport = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    description: "",
    imageUrl: "",
    severity: "Minor",
  });

  useEffect(() => {
    fetchBooking();
  }, [bookingId]);

  const fetchBooking = async () => {
    try {
      const response = await api.get(`/bookings/${bookingId}`);
      setBooking(response.data);
    } catch (error) {
      toast.error("Booking not found");
      navigate("/my-bookings");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post("/damage-reports", {
        bookingId,
        ...formData,
      });

      toast.success("Damage report submitted successfully");
      navigate("/my-bookings");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to submit report");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <PageLoader />;
  if (!booking) return null;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/my-bookings"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to My Bookings
        </Link>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-amber-50 p-6 border-b border-amber-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Report Damage
                </h1>
                <p className="text-amber-700">
                  Help us maintain quality for all riders
                </p>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Bike Info */}
            <div className="flex gap-4 mb-6 pb-6 border-b border-gray-100">
              <img
                src={booking.bike?.image}
                alt={booking.bike?.name}
                className="w-20 h-20 rounded-xl object-cover"
              />
              <div>
                <p className="text-sm text-gray-500">{booking.bike?.brand}</p>
                <h3 className="font-semibold text-gray-900">
                  {booking.bike?.name}
                </h3>
                <p className="text-sm text-gray-500">
                  Booking #{booking._id.slice(-8)}
                </p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Severity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Damage Severity
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {["Minor", "Moderate", "Severe"].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, severity: level })
                      }
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.severity === level
                          ? level === "Minor"
                            ? "border-emerald-500 bg-emerald-50"
                            : level === "Moderate"
                            ? "border-amber-500 bg-amber-50"
                            : "border-red-500 bg-red-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <span
                        className={`block font-medium ${
                          formData.severity === level
                            ? level === "Minor"
                              ? "text-emerald-700"
                              : level === "Moderate"
                              ? "text-amber-700"
                              : "text-red-700"
                            : "text-gray-700"
                        }`}
                      >
                        {level}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Describe the damage
                </label>
                <textarea
                  rows={4}
                  placeholder="Please provide details about the damage you noticed..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none"
                  required
                />
              </div>

              {/* Image URL */}
              <Input
                label="Image URL (optional)"
                type="url"
                placeholder="https://example.com/damage-photo.jpg"
                icon={Camera}
                value={formData.imageUrl}
                onChange={(e) =>
                  setFormData({ ...formData, imageUrl: e.target.value })
                }
                helper="Provide a URL to an image of the damage if available"
              />

              {/* Submit */}
              <Button
                type="submit"
                size="lg"
                fullWidth
                loading={submitting}
                icon={Send}
              >
                Submit Report
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DamageReport;
