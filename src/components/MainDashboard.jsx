import React from 'react';
import { School, Users, Stethoscope, Bot, ArrowRight, Heart, Shield, Users2, Activity } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function MainDashboard({ onNavigate }) {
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
      src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=900&q=80',
      alt: 'Modern hospital facility',
      title: 'Campus Health Center',
      caption: 'State-of-the-art healthcare facilities',
      description: 'A healthy campus starts with modern clinical spaces for students and staff.'
    },
    {
      src: 'https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=900&q=80',
      alt: 'School health screening',
      title: 'Student Wellness Screening',
      caption: 'School health programs and screenings',
      description: 'Structured screening events help identify student needs early and keep classrooms safe.'
    },
    {
      src: 'https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?auto=format&fit=crop&w=900&q=80',
      alt: 'Telemedicine consultation',
      title: 'Virtual Care Sessions',
      caption: 'Remote healthcare consultations',
      description: 'Telemedicine extends care beyond campus, offering faster access to physicians.'
    },
    {
      src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=900&q=80',
      alt: 'Medical technology',
      title: 'Digital Health Tools',
      caption: 'Advanced medical technology integration',
      description: 'Analytics and digital workflows make school health management more efficient.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 via-pink-500 to-indigo-600 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-purple-500/20 via-pink-500/20 to-indigo-600/20 animate-pulse"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-300/10 via-blue-400/10 to-purple-500/10"></div>

      {/* Floating geometric shapes for visual interest */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-yellow-300/20 to-orange-400/20 rounded-full blur-xl animate-bounce" style={{animationDuration: '3s'}}></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-pink-300/20 to-purple-400/20 rounded-full blur-lg animate-bounce" style={{animationDuration: '4s'}}></div>
      <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-br from-blue-300/20 to-cyan-400/20 rounded-full blur-xl animate-bounce" style={{animationDuration: '5s'}}></div>
      <div className="absolute bottom-20 right-10 w-28 h-28 bg-gradient-to-br from-indigo-300/20 to-purple-400/20 rounded-full blur-lg animate-bounce" style={{animationDuration: '3.5s'}}></div>
      {/* Top Navigation Bar */}
      <nav className="bg-gradient-to-r from-blue-600/90 via-purple-600/90 to-indigo-700/90 shadow-lg border-b border-indigo-500/50 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <div className="bg-yellow-400 p-2 rounded-lg shadow-lg">
                <Heart className="h-8 w-8 text-indigo-700" />
              </div>
              <span className="ml-3 text-xl font-bold text-black drop-shadow-sm">Health Platform</span>
            </div>
            <div className="flex space-x-8">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => onNavigate(section.link)}
                  className="flex items-center px-6 py-3 text-sm font-medium text-black hover:text-white hover:bg-gradient-to-r hover:from-yellow-500 hover:to-orange-500 hover:scale-110 active:scale-95 rounded-lg transition-all duration-300 border-2 border-black shadow-lg hover:shadow-xl transform backdrop-blur-sm"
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
      <div className="bg-gradient-to-r from-blue-600/80 via-purple-600/80 to-indigo-700/80 text-black backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
              Comprehensive Health Platform
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto drop-shadow-md">
              Connecting schools, patients, and healthcare providers through an integrated digital health ecosystem
            </p>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white/10 backdrop-blur-md relative z-10 rounded-t-3xl shadow-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 drop-shadow-md">About Our Platform</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto drop-shadow-sm">
            Our Health Platform Demo is designed to demonstrate a comprehensive healthcare management system
            that serves educational institutions, patients, and medical professionals. Built with modern
            technology and user-centered design, it showcases the future of digital health solutions.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="bg-white/90 backdrop-blur-sm p-6 rounded-lg shadow-xl border border-white/20 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 transform cursor-pointer hover:bg-white/95">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg mb-4 hover:scale-110 transition-transform duration-300 shadow-lg">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-700">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Photo Gallery */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4 drop-shadow-md">Platform in Action</h3>
          <p className="text-gray-700 drop-shadow-sm">See how our health platform transforms healthcare delivery</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {photos.map((photo, index) => (
            <div key={index} className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white/20 overflow-hidden hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 transform cursor-pointer hover:bg-white/95 flex flex-col h-full">
              <div className="relative w-full h-64 overflow-hidden bg-gray-100">
                <ImageWithFallback
                  src={photo.src}
                  alt={photo.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="p-6 bg-gradient-to-r from-blue-50/90 to-purple-50/90 backdrop-blur-sm flex-grow flex flex-col justify-between">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{photo.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{photo.caption}</p>
                  <p className="text-sm text-gray-700">{photo.description}</p>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                  Learn more
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}