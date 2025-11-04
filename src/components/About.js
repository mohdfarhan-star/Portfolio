import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Globe, Smartphone, Server, Palette } from 'lucide-react';

const About = () => {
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

  const techStack = [
    {
      category: 'Languages',
      icon: <Code className="w-6 h-6" />,
      technologies: ['Python', 'C++', 'JavaScript', 'SQL']
    },
    {
      category: 'Frontend',
      icon: <Globe className="w-6 h-6" />,
      technologies: ['HTML5', 'CSS3', 'React', 'TailwindCSS']
    },
    {
      category: 'Backend',
      icon: <Server className="w-6 h-6" />,
      technologies: ['Node.js', 'Express', 'RESTful APIs', 'ETL Pipelines']
    },
    {
      category: 'Tools & Database',
      icon: <Database className="w-6 h-6" />,
      technologies: ['MongoDB', 'MySQL', 'Git', 'VS Code', 'PyCharm', 'Postman']
    }
  ];

  const interests = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Automation & Scripting',
      description: 'Passionate about automating workflows and creating efficient Python scripts to solve real-world problems.'
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Data Structures & Algorithms',
      description: 'Love solving complex algorithmic challenges and have solved 400+ problems across multiple platforms.'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Full-Stack Development',
      description: 'Enjoy building end-to-end web applications using modern technologies like MERN stack.'
    }
  ];

  return (
    <section id="about" className="section-padding bg-white dark:bg-dark-900">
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
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Get to know more about my journey, skills, and what drives my passion for development
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Personal Info */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">
                My Journey
              </h3>
              <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  I'm a System Engineer at Tata Consultancy Services with expertise in automation, Python scripting, 
                  and full-stack development. My journey began with a B.Tech in Electronics and Communication Engineering, 
                  where I developed a strong foundation in programming and problem-solving.
                </p>
                <p>
                  Currently, I specialize in automating Windows system workflows using Python, reducing manual effort by 85% 
                  and saving 15+ hours per week. I've developed automation modules, integrated RESTful APIs, and implemented 
                  ETL pipelines using pandas and requests. My work involves configuring cron jobs and supporting CI/CD pipelines 
                  for error-free deployments.
                </p>
                <p>
                  One of my notable projects is <strong className="text-primary-600 dark:text-primary-400">StudyNotion</strong>, 
                  a full-stack education platform built with the MERN stack, featuring secure authentication, payment integration, 
                  and optimized performance. I'm passionate about solving complex problems and have solved 400+ DSA questions 
                  across LeetCode and GeeksforGeeks.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center p-4 bg-gray-50 dark:bg-dark-800 rounded-lg">
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">400+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">DSA Problems Solved</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-dark-800 rounded-lg">
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">85%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Automation Efficiency</div>
                </div>
              </div>
            </motion.div>

            {/* Profile Image Placeholder */}
            <motion.div variants={itemVariants} className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl flex items-center justify-center">
                  <div className="text-white text-6xl font-bold">MK</div>
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-2xl">👨‍💻</span>
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 rounded-full flex items-center justify-center">
                  <span className="text-xl">⚡</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Tech Stack */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-gray-100">
              Tech Stack & Tools
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {techStack.map((category, index) => (
                <motion.div
                  key={category.category}
                  variants={itemVariants}
                  className="card p-6 text-center hover:scale-105 transition-transform duration-300"
                >
                  <div className="flex justify-center mb-4 text-primary-600 dark:text-primary-400">
                    {category.icon}
                  </div>
                  <h4 className="font-semibold mb-3 text-gray-900 dark:text-gray-100">
                    {category.category}
                  </h4>
                  <div className="space-y-1">
                    {category.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="block text-sm text-gray-600 dark:text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Interests */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-gray-100">
              What I'm Passionate About
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {interests.map((interest, index) => (
                <motion.div
                  key={interest.title}
                  variants={itemVariants}
                  className="text-center"
                >
                  <div className="flex justify-center mb-4 text-primary-600 dark:text-primary-400">
                    {interest.icon}
                  </div>
                  <h4 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">
                    {interest.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {interest.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
