import React, { useState } from 'react';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}`}>
      {/* Navigation */}
      <nav className={`fixed w-full z-10 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
          <div className="font-bold text-xl">JACK NISHITA ALFISH</div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <div className="hidden md:flex space-x-6">
              <a href="#about" className="hover:text-blue-500 transition-colors">About</a>
              <a href="#education" className="hover:text-blue-500 transition-colors">Education</a>
              <a href="#projects" className="hover:text-blue-500 transition-colors">Projects</a>
              <a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a>
            </div>
            <button className="md:hidden">☰</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-5xl font-bold mb-4">Hello, I'm <span className="text-blue-500">Jack Nishita Alfish</span></h1>
            <p className={`text-xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Full Stack Developer & UI/UX Enthusiast
            </p>
            <div className="flex space-x-4">
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors">
                Download CV
              </button>
              <button className={`border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-6 py-3 rounded-lg transition-colors ${darkMode ? 'border-blue-400' : ''}`}>
                Contact Me
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 bg-blue-400 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <div className="w-full h-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center text-white text-6xl">
                  JN
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white px-4 py-2 rounded-full shadow-lg">
                Available for work
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">About Me</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-4">My Skills</h3>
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
                    <div className={`h-2 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <div 
                        className="h-full rounded-full bg-blue-500" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Personal Info</h3>
              <div className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                <div className="space-y-4">
                  <div className="flex">
                    <span className="w-32 font-medium">Name:</span>
                    <span>Jack Nishita Alfish</span>
                  </div>
                  <div className="flex">
                    <span className="w-32 font-medium">Email:</span>
                    <span>jack.nishita@example.com</span>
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
      <section id="education" className={`py-20 px-6 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">My Education</h2>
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
              <div key={index} className={`rounded-2xl p-6 ${darkMode ? 'bg-gray-700' : 'bg-white'} shadow-lg`}>
                <div className="flex items-start">
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {edu.year}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mt-4">{edu.degree}</h3>
                <p className={`font-medium mt-2 ${darkMode ? 'text-blue-300' : 'text-blue-600'}`}>{edu.institution}</p>
                <p className={`mt-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">My Projects</h2>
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
              <div key={index} className={`rounded-2xl overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                <div className="h-48 bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center">
                  <div className="text-white text-4xl font-bold">{project.name[0]}</div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-semibold">{project.name}</h3>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                      {project.year}
                    </span>
                  </div>
                  <p className={`mt-2 text-sm ${darkMode ? 'text-blue-300' : 'text-blue-600'}`}>{project.tech}</p>
                  <p className={`mt-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{project.description}</p>
                  <div className="mt-4 flex space-x-3">
                    <button className="text-sm text-blue-500 hover:underline">View Demo</button>
                    <button className="text-sm text-gray-500 hover:underline">Source Code</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 px-6 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Get in Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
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
                    className={`flex items-center p-4 rounded-2xl ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-50'} shadow-md transition-colors`}
                  >
                    <div className="text-2xl mr-4">{item.icon}</div>
                    <div>
                      <div className="font-medium">{item.title}</div>
                      <div className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
              
              <h3 className="text-xl font-semibold mt-10 mb-6">Follow Me</h3>
              <div className="flex space-x-4">
                {['LinkedIn', 'GitHub', 'Twitter', 'Dribbble'].map((social, index) => (
                  <a 
                    key={index} 
                    href="#" 
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-50'} shadow-md transition-colors`}
                  >
                    {social.slice(0, 2)}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-6">Send a Message</h3>
              <form className={`p-6 rounded-2xl ${darkMode ? 'bg-gray-700' : 'bg-white'} shadow-md`}>
                <div className="mb-4">
                  <label className="block mb-2 font-medium">Your Name</label>
                  <input 
                    type="text" 
                    className={`w-full p-3 rounded-lg ${darkMode ? 'bg-gray-600 text-white border-gray-500' : 'bg-gray-50 border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    placeholder="John Doe"
                  />
                </div>
                <div className="mb-4">
                  <label className="block mb-2 font-medium">Your Email</label>
                  <input 
                    type="email" 
                    className={`w-full p-3 rounded-lg ${darkMode ? 'bg-gray-600 text-white border-gray-500' : 'bg-gray-50 border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    placeholder="john@example.com"
                  />
                </div>
                <div className="mb-4">
                  <label className="block mb-2 font-medium">Message</label>
                  <textarea 
                    rows={4}
                    className={`w-full p-3 rounded-lg ${darkMode ? 'bg-gray-600 text-white border-gray-500' : 'bg-gray-50 border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    placeholder="Your message here..."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 px-6 text-center ${darkMode ? 'bg-gray-900' : 'bg-gray-800'} text-gray-400`}>
        <p>© {new Date().getFullYear()} Jack Nishita Alfish. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Portfolio;
