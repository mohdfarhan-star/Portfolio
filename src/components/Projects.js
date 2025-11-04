import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Filter } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const projects = [
    {
      id: 1,
      title: 'StudyNotion',
      description: 'Built a full-stack education platform with 1000+ lines of code, enabling users to create, consume, and rate learning content with 100% secure authentication and role-based access control.',
      image: '/api/placeholder/400/250',
      technologies: ['MongoDB', 'Express', 'React', 'Node.js', 'TailwindCSS'],
      category: 'Full Stack',
      githubUrl: 'https://github.com/mohdfarhan-star/StudyNotion',
      liveUrl: 'https://study-notion-gules-alpha.vercel.app/',
      featured: true,
      achievements: [
        'Performance: 92%, Accessibility: 93%, Best Practices: 100%, SEO: 83%',
        'JWT-based login and OTP verification (99% accuracy) using NodeMailer',
        'Optimized media management by integrating Cloudinary, reducing load times by 30%',
        'Merged Razorpay payment gateway ensuring 100% secure transactions'
      ]
    },
    {
      id: 2,
      title: 'Razorpay Clone',
      description: 'Crafted a pixel-perfect Razorpay landing page clone with 20+ UI components, achieving 100% responsive layout across devices.',
      image: '/api/placeholder/400/250',
      technologies: ['HTML', 'TailwindCSS'],
      category: 'Frontend',
      githubUrl: 'https://github.com/mohdfarhan-star/Razorpay-clone',
      liveUrl: 'https://razorpay-clone-five-neon.vercel.app/',
      featured: true,
      achievements: [
        'Incorporated 10+ gradient transitions and button animations',
        'Reusable utility classes using TailwindCSS for consistent styling',
        'Published on Vercel with 99.9% uptime',
        'Integrated GitHub for continuous version control'
      ]
    },
    {
      id: 3,
      title: 'Automation Scripts',
      description: 'Developed Python automation scripts for Windows systems that streamlined change request workflows, reducing manual effort by 85%.',
      image: '/api/placeholder/400/250',
      technologies: ['Python', 'Pandas', 'Requests', 'Cron', 'RESTful APIs'],
      category: 'Backend',
      githubUrl: 'https://github.com/mohdkonain/automation-scripts',
      liveUrl: '#',
      featured: false,
      achievements: [
        'Reduced manual effort by 85% and saved 15+ hours/week',
        'Developed 2 automation modules improving task completion speed by 40%',
        'Blended 5+ RESTful APIs and applied ETL pipelines',
        'Configured 60+ recurring jobs ensuring 99.9% uptime'
      ]
    },
    {
      id: 4,
      title: 'DSA Problem Solving',
      description: 'Solved 400+ Data Structures and Algorithms questions across multiple platforms including LeetCode and GeeksforGeeks.',
      image: '/api/placeholder/400/250',
      technologies: ['C++', 'Python', 'Data Structures', 'Algorithms'],
      category: 'Programming',
      githubUrl: 'https://github.com/mohdkonain/dsa-solutions',
      liveUrl: 'https://leetcode.com/mohdkonain',
      featured: false,
      achievements: [
        'Solved 400+ DSA questions including LeetCode (200+) and GFG (200+)',
        'Earned two 50-Days Streak Badges on LeetCode',
        'Consistent algorithmic practice and problem-solving',
        'Strong foundation in competitive programming'
      ]
    }
  ];

  const categories = ['All', 'Full Stack', 'Frontend', 'Backend', 'Programming'];
  

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  // const [filteredProjectsState, setfilteredProjectsState] = useState(filteredProjects)

  return (
    <section id="projects" className="section-padding bg-gray-50 dark:bg-dark-800">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              My <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Here are some of the projects I've worked on, showcasing my skills in full-stack development
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === category
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white dark:bg-dark-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-600'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                whileHover={{ y: -10 }}
                className={`card overflow-hidden group ${
                  project.featured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Project Image */}
                <div className="relative overflow-hidden bg-gradient-to-br from-primary-500 to-purple-600 h-48">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-4xl font-bold">{project.title.charAt(0)}</div>
                  </div>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
                  
                  {/* Project Links Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300"
                    >
                      <Github size={20} />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300"
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-medium">
                      Featured
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      {project.title}
                    </h3>
                    <span className="text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 px-2 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Links */}
                  <div className="flex gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300"
                    >
                      <Github size={16} />
                      <span className="text-sm">Code</span>
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm">Live Demo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* View More Button */}
          <motion.div variants={itemVariants} className="text-center mt-12">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/mohdkonain"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              <Github size={20} />
              View More on GitHub
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
