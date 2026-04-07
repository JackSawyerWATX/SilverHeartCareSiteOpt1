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
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1765896387387-0538bc9f997e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxlbGRlcmx5JTIwY2FyZSUyMGNvbXBhc3Npb258ZW58MXx8fHwxNzc1NTg1MDA2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Nurse caring for elderly patient"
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
