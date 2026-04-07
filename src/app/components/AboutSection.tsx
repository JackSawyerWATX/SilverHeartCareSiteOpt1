import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-white to-[#E8EDF4]" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative order-2 md:order-1">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1765896387398-1e1ae8d2eb85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxlbGRlcmx5JTIwY2FyZSUyMGNvbXBhc3Npb258ZW58MXx8fHwxNzc1NTg1MDA2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Two women talking comfortably"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6 order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
              About Silver Heart Care
            </h2>
            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>
                For over five years, Silver Heart Care has been a trusted name in senior care services.
                We are dedicated to enhancing the quality of life for elderly individuals with warmth, respect, 
                and professionalism.
              </p>
              <p>
                Our team of experienced professionals understands the unique challenges facing seniors
                and their families in meeting schedules for doctor and therapy appointments. We work 
                closely with each family to create customized care plans that respect individual preferences, 
                needs, and dignity.
              </p>
              <p>
                Whether it's assistance with household chores, yard cleanups, or tech assistance,
                Silver Heart Care is committed to making daily life easier and more comfortable so 
                seniors can enjoy a greater independence at home.
              </p>
            </div>
            <div className="pt-6 flex gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-[#7B92B5]">5+</div>
                <div className="text-gray-600 mt-2">Years of Service</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#7B92B5]">500+</div>
                <div className="text-gray-600 mt-2">Families Served</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#7B92B5]">50+</div>
                <div className="text-gray-600 mt-2">Care Professionals</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
