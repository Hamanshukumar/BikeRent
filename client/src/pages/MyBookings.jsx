import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  CreditCard,
} from "lucide-react";
import api from "../utils/api";
import Button from "../components/ui/Button";
import { ConfirmModal } from "../components/ui/Modal";
import { PageLoader } from "../components/ui/Spinner";
import { formatPrice, formatDate, getStatusColor } from "../utils/helpers";
import toast from "react-hot-toast";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [damageReports, setDamageReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelModal, setCancelModal] = useState({
    open: false,
    bookingId: null,
  });
  const [viewReportModal, setViewReportModal] = useState({
    open: false,
    report: null,
  });
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [bookingsRes, reportsRes] = await Promise.all([
        api.get("/bookings/my-bookings"),
        api.get("/damage-reports/my-reports"),
      ]);
      setBookings(bookingsRes.data);
      setBookings(bookingsRes.data);
      setDamageReports(reportsRes.data);
    } catch (error) {
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    setCancelling(true);
    try {
      await api.put(`/bookings/${cancelModal.bookingId}/cancel`);
      toast.success("Booking cancelled");
      fetchData();
      setCancelModal({ open: false, bookingId: null });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to cancel");
    } finally {
      setCancelling(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Confirmed":
      case "Completed":
        return <CheckCircle className="w-4 h-4" />;
      case "Cancelled":
        return <XCircle className="w-4 h-4" />;
      case "Pending":
        return <Clock className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getDamageReport = (bookingId) => {
    return damageReports.find(
      (r) => r.booking?._id === bookingId || r.booking === bookingId
    );
  };

  if (loading) return <PageLoader />;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-600 mt-1">
            View and manage your bike rentals
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No bookings yet
            </h3>
            <p className="text-gray-500 mb-6">
              Start exploring our bike collection and book your first ride!
            </p>
            <Link to="/bikes">
              <Button>Browse Bikes</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => {
              const damageReport = getDamageReport(booking._id);

              return (
                <div
                  key={booking._id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Bike Image */}
                    <div className="md:w-64 h-48 md:h-auto flex-shrink-0 relative">
                      <img
                        src={booking.bike?.image}
                        alt={booking.bike?.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md ${
                            booking.status === "Confirmed"
                              ? "bg-green-500/90 text-white"
                              : booking.status === "Completed"
                              ? "bg-gray-800/90 text-white"
                              : booking.status === "Cancelled"
                              ? "bg-red-500/90 text-white"
                              : "bg-yellow-500/90 text-white"
                          }`}
                        >
                          {getStatusIcon(booking.status)}
                          {booking.status}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                              {booking.bike?.name}
                            </h3>
                            <p className="text-gray-500 text-sm">
                              {booking.bike?.brand} • {booking.bike?.type}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-black">
                              {formatPrice(booking.totalPrice)}
                            </p>
                            <span
                              className={`inline-block mt-1 px-2.5 py-0.5 rounded-md text-xs font-medium ${
                                booking.paymentStatus === "Paid"
                                  ? "bg-green-50 text-green-700 border border-green-100"
                                  : "bg-yellow-50 text-yellow-700 border border-yellow-100"
                              }`}
                            >
                              {booking.paymentStatus}
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                            <p className="text-xs text-gray-500 mb-1">
                              Duration
                            </p>
                            <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                              <Clock className="w-4 h-4 text-gray-400" />
                              {booking.totalDays}{" "}
                              {booking.totalDays === 1 ? "day" : "days"}
                            </div>
                          </div>
                          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                            <p className="text-xs text-gray-500 mb-1">Dates</p>
                            <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              {formatDate(booking.startDate)} -{" "}
                              {formatDate(booking.endDate)}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Actions Footer */}
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2">
                          {damageReport ? (
                            <div className="flex items-center gap-2 text-sm font-medium text-red-600 bg-red-50 px-3 py-1.5 rounded-lg">
                              <AlertTriangle className="w-4 h-4" />
                              Damage Reported
                            </div>
                          ) : (
                            <div className="text-sm text-gray-500">
                              Need help?{" "}
                              <a href="#" className="text-black underline">
                                Contact Support
                              </a>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          {booking.status === "Pending" &&
                            booking.paymentStatus === "Pending" && (
                              <Link to={`/payment/${booking._id}`}>
                                <Button size="sm" icon={CreditCard}>
                                  Pay Now
                                </Button>
                              </Link>
                            )}

                          {["Pending", "Confirmed"].includes(
                            booking.status
                          ) && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                setCancelModal({
                                  open: true,
                                  bookingId: booking._id,
                                })
                              }
                            >
                              Cancel
                            </Button>
                          )}

                          {damageReport ? (
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={() =>
                                setViewReportModal({
                                  open: true,
                                  report: damageReport,
                                })
                              }
                            >
                              View Report
                            </Button>
                          ) : (
                            ["Confirmed", "Rented", "Completed"].includes(
                              booking.status
                            ) && (
                              <Link to={`/damage-report/${booking._id}`}>
                                <Button size="sm" variant="secondary">
                                  Report Issue
                                </Button>
                              </Link>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Cancel Modal */}
      <ConfirmModal
        isOpen={cancelModal.open}
        onClose={() => setCancelModal({ open: false, bookingId: null })}
        onConfirm={handleCancel}
        title="Cancel Booking"
        message="Are you sure you want to cancel this booking? This action cannot be undone."
        confirmText="Yes, Cancel Booking"
        loading={cancelling}
      />

      {/* View Report Modal */}
      {viewReportModal.open && viewReportModal.report && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-xl animate-scale-in">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                Damage Report Details
              </h3>
              <button
                onClick={() =>
                  setViewReportModal({ open: false, report: null })
                }
                className="p-1 hover:bg-gray-200 rounded-full transition-colors"
              >
                <XCircle className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Severity
                </span>
                <p
                  className={`mt-1 font-medium ${
                    viewReportModal.report.severity === "Severe"
                      ? "text-red-600"
                      : viewReportModal.report.severity === "Moderate"
                      ? "text-amber-600"
                      : "text-emerald-600"
                  }`}
                >
                  {viewReportModal.report.severity}
                </p>
              </div>

              <div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Description
                </span>
                <p className="mt-1 text-gray-700 bg-gray-50 p-3 rounded-lg text-sm">
                  {viewReportModal.report.description}
                </p>
              </div>

              {viewReportModal.report.imageUrl && (
                <div>
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Image
                  </span>
                  <div className="mt-2 text-center">
                    <img
                      src={viewReportModal.report.imageUrl}
                      alt="Damage"
                      className="max-h-48 rounded-lg mx-auto object-cover border border-gray-200"
                    />
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Report Status</span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      viewReportModal.report.status === "Resolved"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {viewReportModal.report.status || "Pending Review"}
                  </span>
                </div>
                {viewReportModal.report.additionalCharges > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-red-600">
                      Additional Charges
                    </span>
                    <span className="text-lg font-bold text-red-700">
                      {formatPrice(viewReportModal.report.additionalCharges)}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-100 text-right">
              <Button
                onClick={() =>
                  setViewReportModal({ open: false, report: null })
                }
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
