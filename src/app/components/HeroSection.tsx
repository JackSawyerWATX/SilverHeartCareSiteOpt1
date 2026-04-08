import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#E8EDF4] to-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
              Compassionate Care for Your Loved Ones
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We provide safe, reliable transportation to medical appointments and essential errands to help 
              seniors stay healthy, independent, and connected to the care they need.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#request-service"
                className="px-8 py-4 bg-[#7B92B5] text-white font-semibold text-lg rounded-lg hover:bg-[#6A81A4] transition-all shadow-lg hover:shadow-xl"
              >
                Request a Service
              </a>
              <a
                href="#about"
                className="px-8 py-4 bg-white text-[#7B92B5] font-semibold text-lg rounded-lg border-2 border-[#7B92B5] hover:bg-[#E8EDF4] transition-all"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden border border-[#E8EDF4] shadow-[0_60px_180px_-30px_rgba(0,0,0,0.8),0_24px_60px_-18px_rgba(0,0,0,0.6)]">
              <ImageWithFallback
                src="https://media.istockphoto.com/id/1159637659/photo/young-black-woman-driving-car-for-rideshare.webp?a=1&b=1&s=612x612&w=0&k=20&c=4OPhy6ZqTD3U-Syb72sA__baT6I1EE8roAc_7O-cnpI="
                alt="Driving for an elderly patient"
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#7B92B5] opacity-20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
