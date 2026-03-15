import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, Edit, Trash2, Settings, Search } from "lucide-react";
import api from "../../utils/api";
import Button from "../../components/ui/Button";
import { ConfirmModal } from "../../components/ui/Modal";
import { PageLoader } from "../../components/ui/Spinner";
import {
  formatPrice,
  getStatusColor,
  getBikeTypeEmoji,
} from "../../utils/helpers";
import toast from "react-hot-toast";

const AdminBikes = () => {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deleteModal, setDeleteModal] = useState({ open: false, bikeId: null });
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchBikes();
  }, []);

  const fetchBikes = async () => {
    try {
      const response = await api.get("/bikes");
      setBikes(response.data);
    } catch (error) {
      toast.error("Failed to fetch bikes");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/bikes/${deleteModal.bikeId}`);
      toast.success("Bike deleted");
      fetchBikes();
      setDeleteModal({ open: false, bikeId: null });
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  const updateStatus = async (bikeId, status) => {
    try {
      await api.patch(`/bikes/${bikeId}/status`, { status });
      toast.success("Status updated");
      fetchBikes();
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const filteredBikes = bikes.filter(
    (bike) =>
      bike.name.toLowerCase().includes(search.toLowerCase()) ||
      bike.brand.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <PageLoader />;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Manage Bikes</h1>
            <p className="text-gray-600 mt-1">
              Add, edit, and manage your bike fleet
            </p>
          </div>
          <Link to="/admin/bikes/add">
            <Button icon={Plus}>Add New Bike</Button>
          </Link>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search bikes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            {
              label: "Total Bikes",
              value: bikes.length,
              color: "bg-blue-100 text-blue-700",
            },
            {
              label: "Available",
              value: bikes.filter((b) => b.status === "Available").length,
              color: "bg-emerald-100 text-emerald-700",
            },
            {
              label: "Rented",
              value: bikes.filter((b) => b.status === "Rented").length,
              color: "bg-purple-100 text-purple-700",
            },
            {
              label: "Maintenance",
              value: bikes.filter((b) => b.status === "Maintenance").length,
              color: "bg-amber-100 text-amber-700",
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

        {/* Bikes Table */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">
                    Bike
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">
                    Type
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">
                    Price/Day
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">
                    Status
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">
                    Rentals
                  </th>
                  <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredBikes.map((bike) => (
                  <tr
                    key={bike._id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={bike.image}
                          alt={bike.name}
                          className="w-14 h-14 rounded-xl object-cover"
                        />
                        <div>
                          <p className="font-medium text-gray-900">
                            {bike.name}
                          </p>
                          <p className="text-sm text-gray-500">{bike.brand}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 text-gray-700">
                        {getBikeTypeEmoji(bike.type)} {bike.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium">
                      {formatPrice(bike.pricePerDay)}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={bike.status}
                        onChange={(e) => updateStatus(bike._id, e.target.value)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium border-0 cursor-pointer ${getStatusColor(
                          bike.status
                        )}`}
                      >
                        <option value="Available">Available</option>
                        <option value="Rented">Rented</option>
                        <option value="Maintenance">Maintenance</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {bike.totalRentals}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link to={`/admin/bikes/edit/${bike._id}`}>
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <Edit className="w-4 h-4 text-gray-500" />
                          </button>
                        </Link>
                        <button
                          onClick={() =>
                            setDeleteModal({ open: true, bikeId: bike._id })
                          }
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredBikes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No bikes found</p>
            </div>
          )}
        </div>
      </div>

      {/* Delete Modal */}
      <ConfirmModal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, bikeId: null })}
        onConfirm={handleDelete}
        title="Delete Bike"
        message="Are you sure you want to delete this bike? This action cannot be undone."
        confirmText="Delete"
        loading={deleting}
      />
    </div>
  );
};

export default AdminBikes;
