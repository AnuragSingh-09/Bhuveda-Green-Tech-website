import Link from "next/link";
import { Leaf, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-corporate-blue text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
            <img src="/logo.png" style={{ height: "50px" }} />
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-tight text-white">Bhuveda Green Tech</span>
                <span className="text-[10px] text-gray-300 uppercase tracking-widest leading-tight"> Earth Wisdom, Green Tomorrow</span>
              </div>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Premier Environmental & Geoscience Consultancy specializing in Water Management, Sustainability, GIS, Hydrogeology, and Disaster Management.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center">
              Quick Links
              <span className="block h-1 w-8 bg-bhuveda-green-light ml-3 rounded"></span>
            </h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors text-sm">About Us</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-white transition-colors text-sm">Our Services</Link></li>
              <li><Link href="/projects" className="text-gray-300 hover:text-white transition-colors text-sm">Case Studies</Link></li>
              <li><Link href="/team" className="text-gray-300 hover:text-white transition-colors text-sm">Team</Link></li>
            
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center">
              Our Services
              <span className="block h-1 w-8 bg-bhuveda-green-light ml-3 rounded"></span>
            </h3>
            <ul className="space-y-3">
              <li className="text-gray-300 hover:text-white transition-colors text-sm cursor-pointer">Water & Wastewater</li>
              <li className="text-gray-300 hover:text-white transition-colors text-sm cursor-pointer">Environmental Consultancy</li>
              <li className="text-gray-300 hover:text-white transition-colors text-sm cursor-pointer">GIS & Remote Sensing</li>
              <li className="text-gray-300 hover:text-white transition-colors text-sm cursor-pointer">Disaster Management</li>
              <li className="text-gray-300 hover:text-white transition-colors text-sm cursor-pointer">Green Building Consulting</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center">
              Contact Us
              <span className="block h-1 w-8 bg-bhuveda-green-light ml-3 rounded"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-bhuveda-green-light mr-3 mt-1 shrink-0" />
                <span className="text-gray-300 text-sm">9th Floor, Tower C, Logix Cyber Park,
Sector-62, Noida, U.P., India - 201309</span>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-bhuveda-green-light mr-3 mt-1 shrink-0" />
                <span className="text-gray-300 text-sm">Lucknow, Uttar Pradesh, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-bhuveda-green-light mr-3 shrink-0" />
                <span className="text-gray-300 text-sm"> +91-7080007474</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-bhuveda-green-light mr-3 shrink-0" />
                <a href="mailto:bhuvedagreentech@gmail.com" className="text-gray-300 hover:text-white text-sm transition-colors">bhuvedagreentech@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Bhuveda Green Tech Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
