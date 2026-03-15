import { useState, useEffect } from "react";
import { Wrench, Plus, Calendar, CheckCircle, X } from "lucide-react";
import api from "../../utils/api";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import { PageLoader } from "../../components/ui/Spinner";
import { formatDate, getStatusColor } from "../../utils/helpers";
import toast from "react-hot-toast";

const Maintenance = () => {
  const [records, setRecords] = useState([]);
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    bikeId: "",
    scheduledDate: "",
    description: "",
    type: "Routine",
    cost: "",
    notes: "",
  });

  const maintenanceTypes = ["Routine", "Repair", "Inspection", "Emergency"];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [maintenanceRes, bikesRes] = await Promise.all([
        api.get("/admin/maintenance"),
        api.get("/bikes"),
      ]);
      setRecords(maintenanceRes.data);
      setBikes(bikesRes.data);
    } catch (error) {
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post("/admin/maintenance", {
        ...formData,
        cost: Number(formData.cost) || 0,
      });

      toast.success("Maintenance scheduled");
      setIsModalOpen(false);
      setFormData({
        bikeId: "",
        scheduledDate: "",
        description: "",
        type: "Routine",
        cost: "",
        notes: "",
      });
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to schedule");
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/admin/maintenance/${id}`, {
        status,
        completedDate: status === "Completed" ? new Date() : undefined,
      });
      toast.success("Status updated");
      fetchData();
    } catch (error) {
      toast.error("Failed to update");
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Maintenance</h1>
            <p className="text-gray-600 mt-1">
              Schedule and track bike maintenance
            </p>
          </div>
          <Button icon={Plus} onClick={() => setIsModalOpen(true)}>
            Schedule Maintenance
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            {
              label: "Scheduled",
              value: records.filter((r) => r.status === "Scheduled").length,
              color: "bg-blue-100 text-blue-700",
            },
            {
              label: "In Progress",
              value: records.filter((r) => r.status === "In Progress").length,
              color: "bg-amber-100 text-amber-700",
            },
            {
              label: "Completed",
              value: records.filter((r) => r.status === "Completed").length,
              color: "bg-emerald-100 text-emerald-700",
            },
            {
              label: "Total",
              value: records.length,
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

        {/* Records */}
        {records.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wrench className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No maintenance records
            </h3>
            <p className="text-gray-500">
              Schedule maintenance to keep your bikes in top condition
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {records.map((record) => (
              <div
                key={record._id}
                className="bg-white rounded-2xl shadow-sm p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={record.bike?.image}
                      alt={record.bike?.name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {record.bike?.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {record.bike?.brand}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(
                            record.status
                          )}`}
                        >
                          {record.status}
                        </span>
                        <span className="text-sm text-gray-500">
                          {record.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 md:px-6">
                    <p className="text-gray-700 mb-1">{record.description}</p>
                    <p className="text-sm text-gray-500">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Scheduled: {formatDate(record.scheduledDate)}
                    </p>
                    {record.notes && (
                      <p className="text-sm text-gray-400 mt-1">
                        Note: {record.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {record.status === "Scheduled" && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => updateStatus(record._id, "In Progress")}
                      >
                        Start
                      </Button>
                    )}
                    {record.status === "In Progress" && (
                      <Button
                        size="sm"
                        icon={CheckCircle}
                        onClick={() => updateStatus(record._id, "Completed")}
                      >
                        Complete
                      </Button>
                    )}
                    {record.status !== "Completed" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateStatus(record._id, "Cancelled")}
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Schedule Maintenance"
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Bike
            </label>
            <select
              value={formData.bikeId}
              onChange={(e) =>
                setFormData({ ...formData, bikeId: e.target.value })
              }
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 outline-none transition-all"
              required
            >
              <option value="">Choose a bike...</option>
              {bikes.map((bike) => (
                <option key={bike._id} value={bike._id}>
                  {bike.name} - {bike.brand}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Maintenance Type
            </label>
            <div className="flex flex-wrap gap-2">
              {maintenanceTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, type })}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    formData.type === type
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <Input
            label="Scheduled Date"
            type="date"
            value={formData.scheduledDate}
            onChange={(e) =>
              setFormData({ ...formData, scheduledDate: e.target.value })
            }
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              rows={2}
              placeholder="What needs to be done?"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 outline-none transition-all resize-none"
              required
            />
          </div>

          <Input
            label="Estimated Cost (₹)"
            type="number"
            placeholder="0"
            value={formData.cost}
            onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
          />

          <div className="flex gap-3 pt-4">
            <Button type="submit" loading={submitting} fullWidth>
              Schedule
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Maintenance;
