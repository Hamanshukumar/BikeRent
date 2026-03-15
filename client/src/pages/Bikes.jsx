import { useState, useEffect } from "react";
import { Search, Filter, X, Bike as BikeIcon } from "lucide-react";
import api from "../utils/api";
import BikeCard from "../components/BikeCard";
import { PageLoader, Skeleton } from "../components/ui/Spinner";

const Bikes = () => {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const bikeTypes = ["All", "Mountain", "Road", "Electric", "Hybrid", "BMX"];

  useEffect(() => {
    fetchBikes();
  }, [search, selectedType]);

  const fetchBikes = async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (selectedType !== "All") params.append("type", selectedType);

      const response = await api.get(`/bikes?${params}`);
      setBikes(response.data);
    } catch (error) {
      console.error("Failed to fetch bikes");
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedType("All");
  };

  const hasActiveFilters = search || selectedType !== "All";

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Browse Bikes
          </h1>
          <p className="text-gray-600">
            Find your perfect ride from our premium collection
          </p>
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search bikes by name or brand..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              />
            </div>

            {/* Filter Toggle (Mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 rounded-xl border border-gray-200"
            >
              <Filter className="w-5 h-5" />
              Filters
            </button>

            {/* Type Filters (Desktop) */}
            <div className="hidden md:flex items-center gap-2">
              {bikeTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    selectedType === type
                      ? "bg-black text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="md:hidden mt-4 pt-4 border-t border-gray-100">
              <p className="text-sm text-gray-500 mb-3">Bike Type</p>
              <div className="flex flex-wrap gap-2">
                {bikeTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedType === type
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Active Filters */}
          {hasActiveFilters && (
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
              <span className="text-sm text-gray-500">Active filters:</span>
              {search && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                  Search: {search}
                  <button onClick={() => setSearch("")}>
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {selectedType !== "All" && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm">
                  {selectedType}
                  <button onClick={() => setSelectedType("All")}>
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              <button
                onClick={clearFilters}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            {loading ? "Loading..." : `${bikes.length} bikes available`}
          </p>
        </div>

        {/* Bikes Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-sm"
              >
                <Skeleton variant="image" />
                <div className="p-5 space-y-3">
                  <Skeleton className="w-1/4" />
                  <Skeleton variant="title" className="w-3/4" />
                  <Skeleton className="w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : bikes.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <BikeIcon className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No bikes found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search or filters
            </p>
            <button
              onClick={clearFilters}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {bikes.map((bike) => (
              <BikeCard key={bike._id} bike={bike} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bikes;
