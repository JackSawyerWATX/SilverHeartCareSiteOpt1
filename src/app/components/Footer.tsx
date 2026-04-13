import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import logoImage from '../../imports/image-1.jpg';

export function Footer() {
  return (
    <footer className="bg-[#2D3E50] text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <img
                src={logoImage}
                alt="Silver Heart Care"
                className="h-12 w-12 object-contain"
              />
              <span className="ml-3 text-xl font-semibold">
                Silver Heart Care
              </span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Dedicated to providing compassionate, professional care for seniors.
              Our mission is to enhance quality of life through personalized support services.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-[#7B92B5] rounded-full flex items-center justify-center hover:bg-[#6A81A4] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#7B92B5] rounded-full flex items-center justify-center hover:bg-[#6A81A4] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#7B92B5] rounded-full flex items-center justify-center hover:bg-[#6A81A4] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-300 hover:text-[#7B92B5] transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-[#7B92B5] transition-colors">Services</a></li>
              <li><a href="#team" className="text-gray-300 hover:text-[#7B92B5] transition-colors">Our Team</a></li>
              <li><a href="#membership" className="text-gray-300 hover:text-[#7B92B5] transition-colors">Membership</a></li>
              <li><a href="#charity-run" className="text-gray-300 hover:text-[#7B92B5] transition-colors">Charity Run</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div id="contact">
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-1 flex-shrink-0 text-[#7B92B5]" />
                <div>
                  <div className="text-gray-300">(281) 555-0156</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 mt-1 flex-shrink-0 text-[#7B92B5]" />
                <div>
                  <div className="text-gray-300">info@silverheartcare.org</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-[#7B92B5]" />
                <div>
                  <div className="text-gray-300">123 Care Street<br />Sugar Land, TX 77478</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Silver Heart Care. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
