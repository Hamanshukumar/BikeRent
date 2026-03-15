import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Bikes from "./pages/Bikes";
import BikeDetails from "./pages/BikeDetails";
import Booking from "./pages/Booking";
import Payment from "./pages/Payment";
import MyBookings from "./pages/MyBookings";
import DamageReport from "./pages/DamageReport";

// Admin Pages
import AdminBikes from "./pages/admin/AdminBikes";
import AddBike from "./pages/admin/AddBike";
import EditBike from "./pages/admin/EditBike";
import AdminMaintenance from "./pages/admin/Maintenance";
import DamageReports from "./pages/admin/DamageReports";
import AdminBookings from "./pages/admin/AdminBookings";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Admin Route Component
const AdminRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Layout with Navbar and Footer
const Layout = ({ children, showFooter = true }) => {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      {showFooter && <Footer />}
    </>
  );
};

function App() {
  return (
    <Router>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#fff",
            color: "#0f172a",
            borderRadius: "12px",
            boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
            border: "1px solid #e2e8f0",
          },
          success: {
            iconTheme: { primary: "#22c55e", secondary: "#fff" },
          },
          error: {
            iconTheme: { primary: "#ef4444", secondary: "#fff" },
          },
        }}
      />

      <Routes>
        {/* Public Routes - No Footer on Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Public Routes with Layout */}
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/bikes"
          element={
            <Layout>
              <Bikes />
            </Layout>
          }
        />
        <Route
          path="/bikes/:id"
          element={
            <Layout>
              <BikeDetails />
            </Layout>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Layout>
                <Profile />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/book/:bikeId"
          element={
            <ProtectedRoute>
              <Layout showFooter={false}>
                <Booking />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment/:bookingId"
          element={
            <ProtectedRoute>
              <Layout showFooter={false}>
                <Payment />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <Layout>
                <MyBookings />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/damage-report/:bookingId"
          element={
            <ProtectedRoute>
              <Layout showFooter={false}>
                <DamageReport />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/bookings"
          element={
            <AdminRoute>
              <Layout>
                <AdminBookings />
              </Layout>
            </AdminRoute>
          }
        />
        <Route
          path="/admin/bikes"
          element={
            <AdminRoute>
              <Layout>
                <AdminBikes />
              </Layout>
            </AdminRoute>
          }
        />
        <Route
          path="/admin/bikes/add"
          element={
            <AdminRoute>
              <Layout showFooter={false}>
                <AddBike />
              </Layout>
            </AdminRoute>
          }
        />
        <Route
          path="/admin/bikes/edit/:id"
          element={
            <AdminRoute>
              <Layout showFooter={false}>
                <EditBike />
              </Layout>
            </AdminRoute>
          }
        />
        <Route
          path="/admin/maintenance"
          element={
            <AdminRoute>
              <Layout>
                <AdminMaintenance />
              </Layout>
            </AdminRoute>
          }
        />
        <Route
          path="/admin/damage-reports"
          element={
            <AdminRoute>
              <Layout>
                <DamageReports />
              </Layout>
            </AdminRoute>
          }
        />

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
