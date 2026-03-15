import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import api from "../../utils/api";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { PageLoader } from "../../components/ui/Spinner";
import toast from "react-hot-toast";

const EditBike = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    type: "Mountain",
    image: "",
    pricePerDay: "",
    pricePerHour: "",
    description: "",
    specs: {
      gears: "",
      frameSize: "Medium",
      color: "",
      weight: "",
    },
  });

  const bikeTypes = ["Mountain", "Road", "Electric", "Hybrid", "BMX"];
  const frameSizes = ["Small", "Medium", "Large", "X-Large"];

  useEffect(() => {
    fetchBike();
  }, [id]);

  const fetchBike = async () => {
    try {
      const response = await api.get(`/bikes/${id}`);
      const bike = response.data;
      setFormData({
        name: bike.name,
        brand: bike.brand,
        type: bike.type,
        image: bike.image,
        pricePerDay: bike.pricePerDay,
        pricePerHour: bike.pricePerHour,
        description: bike.description || "",
        specs: {
          gears: bike.specs?.gears || "",
          frameSize: bike.specs?.frameSize || "Medium",
          color: bike.specs?.color || "",
          weight: bike.specs?.weight || "",
        },
      });
    } catch (error) {
      toast.error("Bike not found");
      navigate("/admin/bikes");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await api.put(`/bikes/${id}`, {
        ...formData,
        pricePerDay: Number(formData.pricePerDay),
        pricePerHour: Number(formData.pricePerHour),
      });

      toast.success("Bike updated successfully");
      navigate("/admin/bikes");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update bike");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/admin/bikes"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Bikes
        </Link>

        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Bike</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Bike Name"
                placeholder="e.g., Mountain Explorer Pro"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <Input
                label="Brand"
                placeholder="e.g., Trek, Giant"
                value={formData.brand}
                onChange={(e) =>
                  setFormData({ ...formData, brand: e.target.value })
                }
                required
              />
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bike Type
              </label>
              <div className="flex flex-wrap gap-3">
                {bikeTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, type })}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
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

            {/* Image URL */}
            <Input
              label="Image URL"
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={formData.image}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
              required
            />

            {/* Preview */}
            {formData.image && (
              <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                <img
                  src={formData.image}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => (e.target.style.display = "none")}
                />
              </div>
            )}

            {/* Pricing */}
            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Price per Day (₹)"
                type="number"
                placeholder="500"
                value={formData.pricePerDay}
                onChange={(e) =>
                  setFormData({ ...formData, pricePerDay: e.target.value })
                }
                required
              />
              <Input
                label="Price per Hour (₹)"
                type="number"
                placeholder="100"
                value={formData.pricePerHour}
                onChange={(e) =>
                  setFormData({ ...formData, pricePerHour: e.target.value })
                }
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                rows={3}
                placeholder="Describe the bike's features..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none"
              />
            </div>

            {/* Specs */}
            <div className="border-t border-gray-100 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Specifications
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Gears"
                  value={formData.specs.gears}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      specs: { ...formData.specs, gears: e.target.value },
                    })
                  }
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Frame Size
                  </label>
                  <select
                    value={formData.specs.frameSize}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        specs: { ...formData.specs, frameSize: e.target.value },
                      })
                    }
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 outline-none transition-all"
                  >
                    {frameSizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
                <Input
                  label="Color"
                  value={formData.specs.color}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      specs: { ...formData.specs, color: e.target.value },
                    })
                  }
                />
                <Input
                  label="Weight"
                  value={formData.specs.weight}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      specs: { ...formData.specs, weight: e.target.value },
                    })
                  }
                />
              </div>
            </div>

            {/* Submit */}
            <div className="flex gap-4 pt-4">
              <Button type="submit" loading={saving} icon={Save}>
                Save Changes
              </Button>
              <Link to="/admin/bikes">
                <Button type="button" variant="secondary">
                  Cancel
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditBike;
