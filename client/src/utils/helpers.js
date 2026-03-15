// Format price in INR
export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};

// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// Format date for input
export const formatDateForInput = (date) => {
  const d = new Date(date);
  return d.toISOString().split("T")[0];
};

// Calculate days between dates
export const calculateDays = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end - start);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
};

// Get status color
export const getStatusColor = (status) => {
  const colors = {
    Available: "bg-emerald-100 text-emerald-700",
    Rented: "bg-blue-100 text-blue-700",
    Maintenance: "bg-amber-100 text-amber-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Confirmed: "bg-green-100 text-green-700",
    Completed: "bg-gray-100 text-gray-700",
    Cancelled: "bg-red-100 text-red-700",
    Paid: "bg-emerald-100 text-emerald-700",
    Failed: "bg-red-100 text-red-700",
  };
  return colors[status] || "bg-gray-100 text-gray-700";
};

// Get bike type icon
export const getBikeTypeEmoji = (type) => {
  const emojis = {
    Mountain: "🏔️",
    Road: "🚴",
    Electric: "⚡",
    Hybrid: "🔄",
    BMX: "🎯",
  };
  return emojis[type] || "🚲";
};

// Truncate text
export const truncateText = (text, length = 100) => {
  if (!text) return "";
  return text.length > length ? text.substring(0, length) + "..." : text;
};
