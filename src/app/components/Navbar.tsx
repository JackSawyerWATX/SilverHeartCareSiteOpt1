import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import logoImage from '../../imports/image-1.jpg';

export function Navbar() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <img
              src={logoImage}
              alt="Silver Heart Care"
              className="h-16 w-16 object-contain"
            />
            <span className="ml-3 text-xl font-semibold text-[#7B92B5]">
              Silver Heart Care
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <button className="px-4 py-2 text-gray-700 hover:text-[#7B92B5] font-medium flex items-center gap-1 transition-colors">
                About
                <ChevronDown className="w-4 h-4" />
              </button>
              {aboutOpen && (
                <div className="absolute top-full left-0 mt-0 w-56 bg-white rounded-lg shadow-lg border border-gray-100 py-2">
                  <a
                    href="#team"
                    className="block px-4 py-3 text-gray-700 hover:bg-[#E8EDF4] hover:text-[#7B92B5] transition-colors"
                  >
                    Silver Heart Care Team
                  </a>
                  <a
                    href="#contact"
                    className="block px-4 py-3 text-gray-700 hover:bg-[#E8EDF4] hover:text-[#7B92B5] transition-colors"
                  >
                    Contact
                  </a>
                </div>
              )}
            </div>

            {/* Gallery Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setGalleryOpen(true)}
              onMouseLeave={() => setGalleryOpen(false)}
            >
              <button className="px-4 py-2 text-gray-700 hover:text-[#7B92B5] font-medium flex items-center gap-1 transition-colors">
                Gallery
                <ChevronDown className="w-4 h-4" />
              </button>
              {galleryOpen && (
                <div className="absolute top-full left-0 mt-0 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2">
                  <a
                    href="#media"
                    className="block px-4 py-3 text-gray-700 hover:bg-[#E8EDF4] hover:text-[#7B92B5] transition-colors"
                  >
                    Media
                  </a>
                  <a
                    href="#events"
                    className="block px-4 py-3 text-gray-700 hover:bg-[#E8EDF4] hover:text-[#7B92B5] transition-colors"
                  >
                    Events
                  </a>
                  <a
                    href="#anniversary"
                    className="block px-4 py-3 text-gray-700 hover:bg-[#E8EDF4] hover:text-[#7B92B5] transition-colors"
                  >
                    5th Anniversary
                  </a>
                </div>
              )}
            </div>

            {/* Request a Service - Highlighted */}
            <a
              href="#request-service"
              className="px-6 py-3 bg-[#7B92B5] text-white font-semibold text-lg rounded-lg hover:bg-[#6A81A4] transition-all shadow-md hover:shadow-lg mx-2"
            >
              Request a Service
            </a>

            {/* Membership */}
            <a
              href="#membership"
              className="px-4 py-2 text-gray-700 hover:text-[#7B92B5] font-medium transition-colors"
            >
              Membership
            </a>

            {/* Charity Run */}
            <a
              href="#charity-run"
              className="px-4 py-2 text-gray-700 hover:text-[#7B92B5] font-medium transition-colors"
            >
              Charity Run
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="p-2 rounded-md text-gray-700 hover:text-[#7B92B5] hover:bg-gray-100">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
