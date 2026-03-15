import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Phone, Save, Camera } from "lucide-react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import api from "../utils/api";
import toast from "react-hot-toast";
import { formatDate } from "../utils/helpers";

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
  });
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ totalBookings: 0, activeBookings: 0 });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get("/bookings/my-bookings");
      const bookings = response.data;
      setStats({
        totalBookings: bookings.length,
        activeBookings: bookings.filter((b) =>
          ["Pending", "Confirmed", "Active"].includes(b.status)
        ).length,
      });
    } catch (error) {
      console.error("Failed to fetch stats");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.put("/auth/profile", formData);
      updateUser(response.data);
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600 mt-1">Manage your account settings</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 text-center">
              <div className="relative inline-block mb-4">
                <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <Camera className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              <h2 className="text-xl font-semibold text-gray-900">
                {user?.name}
              </h2>
              <p className="text-gray-500">{user?.email}</p>

              <div
                className={`inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full text-sm font-medium ${
                  user?.role === "admin"
                    ? "bg-purple-100 text-purple-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {user?.role === "admin" ? "Administrator" : "Member"}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.totalBookings}
                    </p>
                    <p className="text-sm text-gray-500">Total Rentals</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.activeBookings}
                    </p>
                    <p className="text-sm text-gray-500">Active</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Edit Form */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Personal Information
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="Full name"
                  type="text"
                  icon={User}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />

                <Input
                  label="Email address"
                  type="email"
                  icon={Mail}
                  value={user?.email}
                  disabled
                  helper="Email cannot be changed"
                />

                <Input
                  label="Phone number"
                  type="tel"
                  icon={Phone}
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                />

                <div className="pt-4">
                  <Button type="submit" loading={loading} icon={Save}>
                    Save Changes
                  </Button>
                </div>
              </form>
            </div>

            {/* Account Info */}
            <div className="bg-white rounded-2xl shadow-sm p-8 mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Account Details
              </h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-500">Member since</span>
                  <span className="font-medium text-gray-900">
                    {user?.createdAt ? formatDate(user.createdAt) : "N/A"}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-500">Account type</span>
                  <span className="font-medium text-gray-900 capitalize">
                    {user?.role}
                  </span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-gray-500">User ID</span>
                  <span className="font-mono text-gray-900">
                    {user?._id?.slice(-8)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
