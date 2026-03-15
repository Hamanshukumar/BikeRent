import { useState, useEffect } from "react";
import { AlertTriangle, CheckCircle, Clock, MessageSquare } from "lucide-react";
import api from "../../utils/api";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import { PageLoader } from "../../components/ui/Spinner";
import { formatDate, formatPrice, getStatusColor } from "../../utils/helpers";
import toast from "react-hot-toast";

const DamageReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState(null);
  const [reviewData, setReviewData] = useState({
    adminNotes: "",
    additionalCharges: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await api.get("/damage-reports/admin");
      setReports(response.data);
    } catch (error) {
      toast.error("Failed to fetch reports");
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async (status) => {
    setSubmitting(true);
    try {
      await api.put(`/damage-reports/${selectedReport._id}`, {
        status,
        adminNotes: reviewData.adminNotes,
        additionalCharges: Number(reviewData.additionalCharges) || 0,
      });

      toast.success(`Report marked as ${status.toLowerCase()}`);
      setSelectedReport(null);
      setReviewData({ adminNotes: "", additionalCharges: "" });
      fetchReports();
    } catch (error) {
      toast.error("Failed to update report");
    } finally {
      setSubmitting(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "Minor":
        return "bg-emerald-100 text-emerald-700";
      case "Moderate":
        return "bg-amber-100 text-amber-700";
      case "Severe":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Damage Reports</h1>
          <p className="text-gray-600 mt-1">
            Review and manage damage reports from renters
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            {
              label: "Pending",
              value: reports.filter((r) => r.status === "Pending").length,
              color: "bg-amber-100 text-amber-700",
            },
            {
              label: "Under Review",
              value: reports.filter((r) => r.status === "Under Review").length,
              color: "bg-blue-100 text-blue-700",
            },
            {
              label: "Resolved",
              value: reports.filter((r) => r.status === "Resolved").length,
              color: "bg-emerald-100 text-emerald-700",
            },
            {
              label: "Total",
              value: reports.length,
              color: "bg-gray-100 text-gray-700",
            },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-4">
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p
                className={`text-sm font-medium ${stat.color} inline-block px-2 py-0.5 rounded mt-1`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Reports */}
        {reports.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No damage reports
            </h3>
            <p className="text-gray-500">All bikes are in good condition!</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {reports.map((report) => (
              <div
                key={report._id}
                className="bg-white rounded-2xl shadow-sm p-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  {/* Bike & User Info */}
                  <div className="flex items-start gap-4">
                    <img
                      src={report.bike?.image}
                      alt={report.bike?.name}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {report.bike?.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {report.bike?.brand}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(
                            report.status
                          )}`}
                        >
                          {report.status}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-medium ${getSeverityColor(
                            report.severity
                          )}`}
                        >
                          {report.severity}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Report Details */}
                  <div className="flex-1 lg:px-6">
                    <p className="text-gray-700 mb-2">{report.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span>Reported by: {report.user?.name}</span>
                      <span>Email: {report.user?.email}</span>
                      <span>Date: {formatDate(report.createdAt)}</span>
                    </div>
                    {report.imageUrl && (
                      <a
                        href={report.imageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 text-sm mt-2 inline-block"
                      >
                        View damage photo →
                      </a>
                    )}
                    {report.adminNotes && (
                      <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600">
                          <MessageSquare className="w-4 h-4 inline mr-1" />
                          Admin notes: {report.adminNotes}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {report.status !== "Resolved" &&
                      report.status !== "Dismissed" && (
                        <Button
                          size="sm"
                          onClick={() => {
                            setSelectedReport(report);
                            setReviewData({
                              adminNotes: report.adminNotes || "",
                              additionalCharges: report.additionalCharges || "",
                            });
                          }}
                        >
                          Review
                        </Button>
                      )}
                    {report.additionalCharges > 0 && (
                      <span className="text-sm font-medium text-red-600">
                        +{formatPrice(report.additionalCharges)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Modal */}
      <Modal
        isOpen={!!selectedReport}
        onClose={() => setSelectedReport(null)}
        title="Review Damage Report"
        size="md"
      >
        {selectedReport && (
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-xl">
              <h4 className="font-medium text-gray-900 mb-2">
                {selectedReport.bike?.name}
              </h4>
              <p className="text-gray-600">{selectedReport.description}</p>
              <p className="text-sm text-gray-500 mt-2">
                Severity:{" "}
                <span
                  className={`px-2 py-0.5 rounded ${getSeverityColor(
                    selectedReport.severity
                  )}`}
                >
                  {selectedReport.severity}
                </span>
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin Notes
              </label>
              <textarea
                rows={3}
                placeholder="Add your review notes..."
                value={reviewData.adminNotes}
                onChange={(e) =>
                  setReviewData({ ...reviewData, adminNotes: e.target.value })
                }
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 outline-none transition-all resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Charges (₹)
              </label>
              <input
                type="number"
                placeholder="0"
                value={reviewData.additionalCharges}
                onChange={(e) =>
                  setReviewData({
                    ...reviewData,
                    additionalCharges: e.target.value,
                  })
                }
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 outline-none transition-all"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => handleReview("Resolved")}
                loading={submitting}
                icon={CheckCircle}
              >
                Resolve
              </Button>
              <Button
                variant="secondary"
                onClick={() => handleReview("Dismissed")}
                loading={submitting}
              >
                Dismiss
              </Button>
              <Button variant="outline" onClick={() => setSelectedReport(null)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DamageReports;
