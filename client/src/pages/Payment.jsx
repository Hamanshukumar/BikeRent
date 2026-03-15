import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Shield, CheckCircle, AlertTriangle } from "lucide-react";
import api from "../utils/api";
import Button from "../components/ui/Button";
import { PageLoader } from "../components/ui/Spinner";
import { formatPrice, formatDate } from "../utils/helpers";
import toast from "react-hot-toast";

const Payment = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [razorpayKey, setRazorpayKey] = useState("");

  useEffect(() => {
    fetchBooking();
    fetchRazorpayKey();
  }, [bookingId]);

  const fetchBooking = async () => {
    try {
      const response = await api.get(`/bookings/${bookingId}`);
      setBooking(response.data);

      // If already paid, redirect to my-bookings
      if (response.data.paymentStatus === "Paid") {
        navigate("/my-bookings");
      }
    } catch (error) {
      toast.error("Booking not found");
      navigate("/my-bookings");
    } finally {
      setLoading(false);
    }
  };

  const fetchRazorpayKey = async () => {
    try {
      const response = await api.get("/payments/key");
      setRazorpayKey(response.data.key);
    } catch (error) {
      console.error("Failed to fetch Razorpay key");
    }
  };

  const handlePayment = async () => {
    setProcessing(true);

    try {
      // Create order
      const orderResponse = await api.post("/payments/create-order", {
        bookingId,
      });
      const { orderId, amount, currency } = orderResponse.data;

      // Load Razorpay
      const options = {
        key: razorpayKey,
        amount: amount,
        currency: currency,
        name: "RideOn Bike Rentals",
        description: `Booking for ${booking.bike.name}`,
        order_id: orderId,
        handler: async function (response) {
          try {
            // Verify payment
            await api.post("/payments/verify", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              bookingId,
            });

            toast.success("Payment successful!");
            navigate("/my-bookings");
          } catch (error) {
            toast.error("Payment verification failed");
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: user.phone,
        },
        theme: {
          color: "#3b82f6",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error("Payment Error:", error);
      toast.error(error.response?.data?.message || "Payment failed");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <PageLoader />;
  if (!booking) return null;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-black p-6 text-white">
            <h1 className="text-2xl font-bold mb-2">Complete Payment</h1>
            <p className="text-gray-400">Secure payment powered by Razorpay</p>
          </div>

          <div className="p-6">
            {/* Bike Info */}
            <div className="flex gap-4 mb-6 pb-6 border-b border-gray-100">
              <img
                src={booking.bike.image}
                alt={booking.bike.name}
                className="w-24 h-24 rounded-xl object-cover"
              />
              <div>
                <p className="text-sm text-gray-500">{booking.bike.brand}</p>
                <h3 className="font-semibold text-gray-900 text-lg">
                  {booking.bike.name}
                </h3>
                <p className="text-sm text-gray-500">{booking.bike.type}</p>
              </div>
            </div>

            {/* Booking Details */}
            <div className="space-y-4 mb-6 pb-6 border-b border-gray-100">
              <div className="flex justify-between">
                <span className="text-gray-600">Pickup Date</span>
                <span className="font-medium">
                  {formatDate(booking.startDate)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Return Date</span>
                <span className="font-medium">
                  {formatDate(booking.endDate)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration</span>
                <span className="font-medium">{booking.totalDays} days</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-semibold text-gray-900">
                Total Amount
              </span>
              <span className="text-3xl font-bold text-black">
                {formatPrice(booking.totalPrice)}
              </span>
            </div>

            {/* Security Badge */}
            <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-xl mb-6">
              <Shield className="w-6 h-6 text-emerald-600" />
              <div>
                <p className="font-medium text-emerald-900">Secure Payment</p>
                <p className="text-sm text-emerald-600">
                  256-bit SSL encryption
                </p>
              </div>
            </div>

            {/* Pay Button */}
            <Button
              onClick={handlePayment}
              size="xl"
              fullWidth
              loading={processing}
            >
              Pay {formatPrice(booking.totalPrice)}
            </Button>

            <p className="text-center text-sm text-gray-500 mt-4">
              By clicking Pay, you agree to our terms and conditions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
