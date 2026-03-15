import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ArrowRight,
  Bike,
  Shield,
  Clock,
  MapPin,
  Calendar,
  Star,
  ChevronRight,
} from "lucide-react";

const Home = () => {
  const { isAuthenticated } = useAuth();

  const suggestions = [
    {
      title: "Rent a Bike",
      description:
        "Choose from our fleet of premium bikes. Request a ride in minutes.",
      image:
        "https://www.devittinsurance.com/wp-content/uploads/2019/07/E5D37888_1-scaled.jpg",
      link: "/bikes",
    },
    {
      title: "Reserve",
      description:
        "Book your bike in advance so you can relax on the day of your trip.",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
      link: "/bikes",
    },
    {
      title: "City Tours",
      description: "Explore the city with our guided bike tour packages.",
      image:
        "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?w=400&q=80",
      link: "/bikes",
    },
  ];

  const features = [
    {
      icon: Bike,
      title: "Premium Fleet",
      description:
        "Choose from our collection of top-brand mountain, road, and electric bikes.",
    },
    {
      icon: Shield,
      title: "Fully Insured",
      description:
        "Every rental comes with comprehensive insurance coverage for peace of mind.",
    },
    {
      icon: Clock,
      title: "Flexible Rentals",
      description:
        "Rent by the hour or day. Cancel anytime with full refund up to 24 hours before.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-100 mb-8 animate-fade-in shadow-sm">
            <div className="flex -space-x-2 mr-1">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-6 h-6 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden`}
                >
                  <img
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="User"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-gray-900">
                10,300+
              </span>
              <span className="text-sm text-gray-600">people loved</span>
              <Star className="w-4 h-4 text-red-500 fill-red-500" />
            </div>
          </div>

          {/* Heading */}
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-black tracking-tight mb-8 max-w-5xl animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            Ride anywhere
            <br />
            with RideOn
          </h1>

          {/* Illustration */}
          <div
            className="relative w-full max-w-5xl mb-12 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="relative aspect-video md:aspect-21/9 rounded-[2.5rem] overflow-hidden bg-gray-100 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Mountain biking adventure"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              {/* Overlay gradient for text readability if needed, but keeping it clean for now */}
              <div className="absolute inset-0 bg-black/10"></div>
            </div>

            {/* Floating Elements / Decorations (Optional, effectively part of illustration) */}
            <div className="absolute -bottom-6 -right-6 md:right-12 bg-white p-4 rounded-2xl shadow-xl animate-slide-in hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">100% Secure</p>
                  <p className="text-xs text-gray-500">Verified Rentals</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div
            className="flex flex-col items-center gap-4 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <Link
              to="/bikes"
              className="inline-flex items-center gap-2 px-10 py-5 bg-black text-white text-lg font-medium rounded-full hover:bg-gray-900 hover:scale-105 transition-all shadow-xl shadow-gray-200"
            >
              See bikes
              <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-sm text-gray-500">
              No credit card required for browsing
            </p>
          </div>
        </div>
      </section>

      {/* Suggestions Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-black mb-8">Suggestions</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {suggestions.map((item, index) => (
              <Link
                key={index}
                to={item.link}
                className="group bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-black mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {item.description}
                    </p>
                    <button className="px-4 py-2 bg-white text-black text-sm font-medium rounded-full border border-gray-200 hover:bg-gray-50 transition-colors">
                      Details
                    </button>
                  </div>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-lg ml-4"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Login CTA Section */}
      {!isAuthenticated && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-black mb-4">
                  Log in to see your account details
                </h2>
                <p className="text-gray-600 mb-6">
                  View past rides, tailored suggestions, support resources, and
                  more.
                </p>
                <div className="flex items-center gap-4">
                  <Link
                    to="/login"
                    className="px-6 py-3 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    Log in to your account
                  </Link>
                  <Link
                    to="/register"
                    className="text-gray-600 hover:text-black transition-colors font-medium"
                  >
                    Create an account
                  </Link>
                </div>
              </div>
              <div className="flex justify-center">
                <img
                  src="https://images.unsplash.com/photo-1534787238916-9ba6764efd4f?w=500&q=80"
                  alt="Happy riders"
                  className="w-80 h-64 object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-black mb-4 text-center">
            Why choose RideOn?
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            We make bike rentals simple, safe, and enjoyable for everyone.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-8">
                <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-xl font-semibold text-black mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-black mb-2">
                500+
              </p>
              <p className="text-gray-600">Happy Riders</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-black mb-2">
                50+
              </p>
              <p className="text-gray-600">Premium Bikes</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-black mb-2">
                4.9
              </p>
              <p className="text-gray-600">Average Rating</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-black mb-2">
                24/7
              </p>
              <p className="text-gray-600">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Ready to start riding?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of happy riders. Book your first rental today and
            discover the joy of cycling.
          </p>
          <Link
            to="/bikes"
            className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
          >
            Explore our fleet
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
