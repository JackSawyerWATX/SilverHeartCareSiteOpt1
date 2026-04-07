import { Heart, Home, Calendar, Users } from 'lucide-react';

export function ServicesSection() {
  const services = [
    {
      icon: Heart,
      title: 'Personal Care',
      description: 'Compassionate assistance with daily living activities, medication management, and health monitoring.',
      color: 'bg-[#E8EDF4]'
    },
    {
      icon: Home,
      title: 'Home Care Services',
      description: 'Professional in-home support to help seniors maintain independence in familiar surroundings.',
      color: 'bg-[#F5E8ED]'
    },
    {
      icon: Calendar,
      title: 'Companionship',
      description: 'Friendly social engagement, activities, and emotional support to combat loneliness.',
      color: 'bg-[#E8F4ED]'
    },
    {
      icon: Users,
      title: 'Respite Care',
      description: 'Temporary relief for family caregivers, ensuring continuous quality care for your loved ones.',
      color: 'bg-[#FFF4E8]'
    }
  ];

  return (
    <section className="py-20 px-4 bg-white" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Providing comprehensive care solutions tailored to meet the unique needs of each individual
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="p-8 rounded-xl hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#7B92B5] group"
              >
                <div className={`w-16 h-16 ${service.color} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-[#7B92B5]" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
