import React, { useState } from 'react';

const OrangePortfolio = () => {
  const [activeSection, setActiveSection] = useState('about');

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-10 bg-white shadow-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-bold text-2xl">
            <span className="text-orange-500">J</span>ACK
            <span className="text-orange-500">N</span>ISHITA
            <span className="text-orange-500">A</span>LFISH
          </div>
          <div className="hidden md:flex space-x-8">
            {['About', 'Education', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => setActiveSection(item.toLowerCase())}
                className={`font-medium transition-colors ${
                  activeSection === item.toLowerCase() 
                    ? 'text-orange-500 border-b-2 border-orange-500' 
                    : 'text-gray-600 hover:text-orange-400'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <button className="md:hidden text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-white to-orange-50">
        <div className="container mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Hello, I'm <span className="text-orange-500">Jack Nishita Alfish</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Full Stack Developer & UI/UX Enthusiast
            </p>
            <div className="flex space-x-4">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg transition-colors shadow-md">
                Download CV
              </button>
              <button className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-6 py-3 rounded-lg transition-colors">
                Contact Me
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 bg-orange-100 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-6xl">
                  JN
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-orange-500 text-white px-4 py-2 rounded-full shadow-lg">
                Available for work
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center relative">
            <span className="relative inline-block">
              About Me
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-orange-500"></span>
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-orange-500">My Skills</h3>
              <div className="space-y-4">
                {[
                  { name: 'React & TypeScript', level: 90 },
                  { name: 'Node.js Development', level: 85 },
                  { name: 'UI/UX Design', level: 75 },
                  { name: 'Cloud Infrastructure', level: 80 }
                ].map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-200">
                      <div 
                        className="h-full rounded-full bg-orange-500" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4 text-orange-500">Personal Info</h3>
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-orange-100">
                <div className="space-y-4">
                  <div className="flex">
                    <span className="w-32 font-medium">Name:</span>
                    <span>Jack Nishita Alfish</span>
                  </div>
                  <div className="flex">
                    <span className="w-32 font-medium">Email:</span>
                    <span className="text-orange-500">jack.nishita@example.com</span>
                  </div>
                  <div className="flex">
                    <span className="w-32 font-medium">Phone:</span>
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex">
                    <span className="w-32 font-medium">Location:</span>
                    <span>San Francisco, CA</span>
                  </div>
                  <div className="flex">
                    <span className="w-32 font-medium">Status:</span>
                    <span className="text-green-500">Available for freelance</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6 bg-orange-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center relative">
            <span className="relative inline-block">
              My Education
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-orange-500"></span>
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { 
                year: '2018-2022', 
                degree: 'B.S. Computer Science', 
                institution: 'Tech University',
                description: 'Specialized in software engineering and web development. Graduated with honors.'
              },
              { 
                year: '2022-2023', 
                degree: 'M.S. Software Engineering', 
                institution: 'Institute of Advanced Technology',
                description: 'Focused on advanced algorithms, cloud computing, and distributed systems.'
              }
            ].map((edu, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-orange-100">
                <div className="flex items-start">
                  <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    {edu.year}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mt-4">{edu.degree}</h3>
                <p className="font-medium mt-2 text-orange-500">{edu.institution}</p>
                <p className="mt-3 text-gray-600">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center relative">
            <span className="relative inline-block">
              My Projects
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-orange-500"></span>
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'E-commerce Platform',
                year: '2023',
                tech: 'React, Node.js, MongoDB',
                description: 'A full-featured online shopping platform with payment integration and admin dashboard.'
              },
              {
                name: 'Task Management App',
                year: '2022',
                tech: 'Vue.js, Express, PostgreSQL',
                description: 'Productivity application with team collaboration features and real-time updates.'
              },
              {
                name: 'Health & Fitness Tracker',
                year: '2022',
                tech: 'React Native, Firebase',
                description: 'Mobile application for tracking workouts, nutrition, and health metrics.'
              }
            ].map((project, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-orange-100 transition-transform hover:scale-105">
                <div className="h-48 bg-gradient-to-r from-orange-400 to-orange-600 flex items-center justify-center">
                  <div className="text-white text-4xl font-bold">{project.name[0]}</div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-semibold">{project.name}</h3>
                    <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium">
                      {project.year}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-orange-500">{project.tech}</p>
                  <p className="mt-3 text-gray-600">{project.description}</p>
                  <div className="mt-4 flex space-x-3">
                    <button className="text-sm text-orange-500 hover:underline">View Demo</button>
                    <button className="text-sm text-gray-500 hover:underline">Source Code</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-orange-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center relative">
            <span className="relative inline-block">
              Get in Touch
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-orange-500"></span>
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-6 text-orange-500">Contact Information</h3>
              <div className="space-y-6">
                {[
                  {
                    icon: '📧',
                    title: 'Email',
                    value: 'jack.nishita@example.com',
                    link: 'mailto:jack.nishita@example.com'
                  },
                  {
                    icon: '📱',
                    title: 'Phone',
                    value: '+1 (555) 123-4567',
                    link: 'tel:+15551234567'
                  },
                  {
                    icon: '📍',
                    title: 'Location',
                    value: 'San Francisco, CA',
                    link: '#'
                  }
                ].map((item, index) => (
                  <a 
                    key={index} 
                    href={item.link} 
                    className="flex items-center p-4 rounded-2xl bg-white shadow-md hover:shadow-lg transition-shadow"
                  >
                    <div className="text-2xl mr-4">{item.icon}</div>
                    <div>
                      <div className="font-medium">{item.title}</div>
                      <div className="text-gray-600">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
              
              <h3 className="text-xl font-semibold mt-10 mb-6 text-orange-500">Follow Me</h3>
              <div className="flex space-x-4">
                {['LinkedIn', 'GitHub', 'Twitter', 'Dribbble'].map((social, index) => (
                  <a 
                    key={index} 
                    href="#" 
                    className="w-12 h-12 rounded-full flex items-center justify-center bg-white shadow-md hover:shadow-lg transition-shadow"
                  >
                    {social.slice(0, 2)}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-6 text-orange-500">Send a Message</h3>
              <form className="bg-white rounded-2xl p-6 shadow-md">
                <div className="mb-4">
                  <label className="block mb-2 font-medium">Your Name</label>
                  <input 
                    type="text" 
                    className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="John Doe"
                  />
                </div>
                <div className="mb-4">
                  <label className="block mb-2 font-medium">Your Email</label>
                  <input 
                    type="email" 
                    className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="mb-4">
                  <label className="block mb-2 font-medium">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Your message here..."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg transition-colors shadow-md"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center bg-orange-500 text-white">
        <p>© {new Date().getFullYear()} Jack Nishita Alfish. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default OrangePortfolio;