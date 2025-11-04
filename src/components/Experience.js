import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Award, BookOpen, Briefcase, GraduationCap } from 'lucide-react';

const Experience = () => {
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

  const experiences = [
    {
      id: 1,
      type: 'work',
      title: 'System Engineer',
      company: 'Tata Consultancy Services',
      location: 'Gurugram, India',
      period: 'Aug 2024 – Present',
      description: 'Automated and streamlined change request workflows on Windows systems using Python scripting, reducing manual effort by 85% and saving 15+ hours/week.',
      achievements: [
        'Automated change request workflows reducing manual effort by 85%',
        'Developed and deployed 2 automation modules improving task completion speed by 40%',
        'Blended 5+ RESTful APIs and applied ETL pipelines using pandas and requests',
        'Configured and scheduled 60+ recurring jobs using cron ensuring 99.9% uptime',
        'Utilized Git version control and supported CI/CD pipelines enabling 100% error-free deployments'
      ],
      technologies: ['Python', 'RESTful APIs', 'ETL', 'Pandas', 'Git', 'CI/CD', 'Cron']
    },
    {
      id: 2,
      type: 'education',
      title: 'B.Tech - Electronics and Communication Engineering',
      company: 'Rewa Engineering College, Rewa',
      location: 'Rewa, Madhya Pradesh',
      period: '2020 – 2024',
      description: 'Bachelor of Technology in Electronics and Communication Engineering with a focus on technical skills and programming.',
      achievements: [
        'CGPA: 7.12',
        'Solved 400+ DSA questions including LeetCode (200+) and GFG (200+)',
        'Earned two 50-Days Streak Badges on LeetCode for consistent algorithmic practice',
        'Strong foundation in Data Structures and Algorithms'
      ],
      technologies: ['C++', 'Python', 'Data Structures', 'Algorithms', 'DBMS']
    },
    {
      id: 3,
      type: 'education',
      title: '12th : PCM : MPBSE',
      company: 'BNP Memorial School, Rewa',
      location: 'Rewa, Madhya Pradesh',
      period: '2019 – 2020',
      description: 'Higher Secondary Education with Physics, Chemistry, and Mathematics.',
      achievements: [
        'Percentage: 85%',
        'Strong foundation in Mathematics and Science',
        'Developed analytical and problem-solving skills'
      ],
      technologies: ['Mathematics', 'Physics', 'Chemistry']
    },
    {
      id: 4,
      type: 'education',
      title: '10th : MPBSE',
      company: 'BNP Memorial School, Rewa',
      location: 'Rewa, Madhya Pradesh',
      period: '2017 – 2018',
      description: 'Secondary Education with excellent academic performance.',
      achievements: [
        'Percentage: 89.4%',
        'Consistent academic excellence',
        'Strong foundation in core subjects'
      ],
      technologies: ['Core Subjects', 'Mathematics', 'Science']
    }
  ];

  const certifications = [
    {
      name: 'AWS Certified Developer Associate',
      issuer: 'Amazon Web Services',
      date: '2023',
      icon: '☁️'
    },
    {
      name: 'React Developer Certification',
      issuer: 'Meta',
      date: '2023',
      icon: '⚛️'
    },
    {
      name: 'MongoDB Certified Developer',
      issuer: 'MongoDB University',
      date: '2022',
      icon: '🍃'
    },
    {
      name: 'JavaScript Algorithms and Data Structures',
      issuer: 'freeCodeCamp',
      date: '2022',
      icon: '🏆'
    }
  ];

  const TimelineItem = ({ item, index }) => {
    const isWork = item.type === 'work';
    const isLeft = index % 2 === 0;

    return (
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        className={`flex items-center mb-12 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
      >
        {/* Content */}
        <div className={`w-full md:w-5/12 ${isLeft ? 'md:pr-8' : 'md:pl-8'}`}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="card p-6"
          >
            <div className="flex items-center mb-3">
              <div className={`p-2 rounded-lg mr-3 ${
                isWork 
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' 
                  : 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
              }`}>
                {isWork ? <Briefcase size={20} /> : <GraduationCap size={20} />}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  {item.title}
                </h3>
                <p className="text-primary-600 dark:text-primary-400 font-medium">
                  {item.company}
                </p>
              </div>
            </div>

            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
              <Calendar size={16} className="mr-2" />
              <span className="mr-4">{item.period}</span>
              <MapPin size={16} className="mr-2" />
              <span>{item.location}</span>
            </div>

            <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              {item.description}
            </p>

            {/* Achievements */}
            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Key {isWork ? 'Achievements' : 'Highlights'}:
              </h4>
              <ul className="space-y-1">
                {item.achievements.map((achievement, idx) => (
                  <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                    <span className="text-primary-600 dark:text-primary-400 mr-2">•</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Timeline Line */}
        <div className="hidden md:flex w-2/12 justify-center">
          <div className="relative">
            <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-dark-900 shadow-lg"></div>
            {index < experiences.length - 1 && (
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-0.5 h-20 bg-gray-300 dark:bg-dark-600"></div>
            )}
          </div>
        </div>

        {/* Spacer for opposite side */}
        <div className="hidden md:block w-5/12"></div>
      </motion.div>
    );
  };

  return (
    <section id="experience" className="section-padding bg-gray-50 dark:bg-dark-800">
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
              Experience & <span className="text-gradient">Education</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              My professional journey and educational background in software development
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Mobile Timeline Line */}
            <div className="md:hidden absolute left-6 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-dark-600"></div>
            
            {experiences.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </div>

          {/* Certifications */}
          <motion.div variants={itemVariants} className="mt-16">
            <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-gray-100">
              Certifications & Achievements
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="card p-6 text-center"
                >
                  <div className="text-4xl mb-4">{cert.icon}</div>
                  <h4 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">
                    {cert.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    {cert.date}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div variants={itemVariants} className="mt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: '1+', label: 'Years Experience' },
                { number: '15+', label: 'Projects Completed' },
                { number: '4', label: 'Certifications' },
                { number: '1000+', label: 'Hours Coded' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
