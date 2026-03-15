import { Link } from "react-router-dom";
import {
  Bike,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Youtube,
  Instagram,
  Twitter,
} from "lucide-react";

const Footer = () => {
  const companyLinks = [
    { name: "About us", href: "#" },
    { name: "Our offerings", href: "#" },
    { name: "Newsroom", href: "#" },
    { name: "Investors", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Careers", href: "#" },
  ];

  const productLinks = [
    { name: "Rent a Bike", href: "/bikes" },
    { name: "Reserve", href: "/bikes" },
    { name: "City Tours", href: "#" },
    { name: "For Business", href: "#" },
  ];

  const travelLinks = [
    { name: "Airports", href: "#" },
    { name: "Cities", href: "#" },
    { name: "Stations", href: "#" },
  ];

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <Bike className="w-6 h-6 text-black" />
              </div>
              <span className="text-xl font-semibold text-white">RideOn</span>
            </Link>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Visit Help Center
            </a>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold mb-4">Products</h3>
            <ul className="space-y-3">
              {productLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Travel */}
          <div>
            <h3 className="text-white font-semibold mb-4">Travel</h3>
            <ul className="space-y-3">
              {travelLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-400 text-sm">
                  123 Cycling Street, Delhi
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-400 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-400 text-sm">hello@rideon.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex gap-4 mb-8">
          <a
            href="#"
            className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
          >
            <Linkedin className="w-5 h-5 text-white" />
          </a>
          <a
            href="#"
            className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
          >
            <Youtube className="w-5 h-5 text-white" />
          </a>
          <a
            href="#"
            className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
          >
            <Instagram className="w-5 h-5 text-white" />
          </a>
          <a
            href="#"
            className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
          >
            <Twitter className="w-5 h-5 text-white" />
          </a>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} RideOn. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Accessibility
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
