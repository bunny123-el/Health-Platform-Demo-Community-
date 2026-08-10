import React from 'react';
import { School, Users, Stethoscope, Bot, ArrowRight, Heart, Shield, Users2, Activity } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function MainDashboard({ onNavigate }: { onNavigate: (link: string) => void }) {
  const sections = [
    {
      id: 'school',
      title: 'School Section',
      subtitle: 'Student registration, screenings & school health workflows',
      icon: School,
      link: 'school_home',
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      id: 'patient',
      title: 'Patient Section',
      subtitle: 'Patient onboarding, appointments & records',
      icon: Users,
      link: 'patient_dashboard',
      color: 'bg-green-500',
      lightColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      id: 'doctor',
      title: 'Doctor Section',
      subtitle: 'Appointments, teleconsults, student reviews',
      icon: Stethoscope,
      link: 'doctor_appointments',
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      id: 'bots',
      title: 'Bots Hub',
      subtitle: 'Simulated AI assistants (front-end demo only)',
      icon: Bot,
      link: 'bots_hub',
      color: 'bg-orange-500',
      lightColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    }
  ];

  const features = [
    {
      icon: Heart,
      title: 'Comprehensive Health Management',
      description: 'Integrated platform for schools, patients, and healthcare providers'
    },
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'Built with privacy and security standards for healthcare data'
    },
    {
      icon: Users2,
      title: 'Community Focused',
      description: 'Designed to serve educational institutions and local communities'
    },
    {
      icon: Activity,
      title: 'AI-Powered Insights',
      description: 'Advanced analytics and AI assistants for better health outcomes'
    }
  ];

  const photos = [
    {
      src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=400&q=80',
      alt: 'Modern hospital facility',
      caption: 'State-of-the-art healthcare facilities'
    },
    {
      src: 'https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=400&q=80',
      alt: 'School health screening',
      caption: 'School health programs and screenings'
    },
    {
      src: 'https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?auto=format&fit=crop&w=400&q=80',
      alt: 'Telemedicine consultation',
      caption: 'Remote healthcare consultations'
    },
    {
      src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=400&q=80',
      alt: 'Medical technology',
      caption: 'Advanced medical technology integration'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Top Navigation Bar */}
      <nav className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 shadow-lg border-b border-indigo-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <div className="bg-yellow-400 p-2 rounded-lg">
                <Heart className="h-8 w-8 text-indigo-700" />
              </div>
              <span className="ml-3 text-xl font-bold text-black drop-shadow-sm">Health Platform</span>
            </div>
            <div className="flex space-x-8">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => onNavigate(section.link)}
                  className="flex items-center px-6 py-3 text-sm font-medium text-black hover:text-white hover:bg-gradient-to-r hover:from-yellow-500 hover:to-orange-500 hover:scale-110 active:scale-95 rounded-lg transition-all duration-300 border-2 border-black shadow-lg hover:shadow-xl transform"
                >
                  <section.icon className="h-5 w-5 mr-2" />
                  {section.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Comprehensive Health Platform
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Connecting schools, patients, and healthcare providers through an integrated digital health ecosystem
            </p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-r from-white via-blue-50 to-indigo-50">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">About Our Platform</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our Health Platform Demo is designed to demonstrate a comprehensive healthcare management system
            that serves educational institutions, patients, and medical professionals. Built with modern
            technology and user-centered design, it showcases the future of digital health solutions.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="bg-gradient-to-br from-blue-100 to-purple-100 p-6 rounded-lg shadow-md border border-blue-200 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 transform cursor-pointer">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg mb-4 hover:scale-110 transition-transform duration-300">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Photo Gallery */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Platform in Action</h3>
          <p className="text-gray-600">See how our health platform transforms healthcare delivery</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {photos.map((photo, index) => (
            <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 transform cursor-pointer flex flex-col justify-between">
              <div>
                <div className="w-full h-40 overflow-hidden bg-gray-100 flex items-center justify-center">
                  <ImageWithFallback
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50">
                  <p className="text-sm text-gray-600">{photo.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}