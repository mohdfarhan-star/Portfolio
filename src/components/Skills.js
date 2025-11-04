import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Globe, Server, Palette, Settings } from 'lucide-react';

const Skills = () => {
  const [skillsInView, setSkillsInView] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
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

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Globe className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
        { name: 'React', level: 85 },
        { name: 'TailwindCSS', level: 85 },
        { name: 'JavaScript', level: 85 },
        { name: 'Responsive Design', level: 90 }
      ]
    },
    {
      title: 'Backend Development',
      icon: <Server className="w-8 h-8" />,
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Node.js', level: 80 },
        { name: 'Express', level: 80 },
        { name: 'Python', level: 90 },
        { name: 'RESTful APIs', level: 85 },
        { name: 'ETL Pipelines', level: 80 },
        { name: 'Automation', level: 85 }
      ]
    },
    {
      title: 'Database & Storage',
      icon: <Database className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'MongoDB', level: 85 },
        { name: 'MySQL', level: 80 },
        { name: 'DBMS', level: 85 },
        { name: 'Data Structures', level: 90 },
        { name: 'Algorithms', level: 85 },
        { name: 'Database Design', level: 80 }
      ]
    },
    {
      title: 'Tools & Technologies',
      icon: <Settings className="w-8 h-8" />,
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'Git', level: 95 },
        { name: 'VS Code', level: 95 },
        { name: 'PyCharm', level: 85 },
        { name: 'Postman', level: 85 },
        { name: 'CI/CD', level: 80 },
        { name: 'Cron Jobs', level: 85 }
      ]
    }
  ];

  const programmingLanguages = [
    { name: 'Python', level: 90, color: 'bg-blue-500' },
    { name: 'C++', level: 85, color: 'bg-purple-500' },
    { name: 'JavaScript', level: 85, color: 'bg-yellow-500' },
    { name: 'SQL', level: 80, color: 'bg-green-500' },
    { name: 'HTML/CSS', level: 95, color: 'bg-orange-500' },
    { name: 'Pandas', level: 80, color: 'bg-blue-600' }
  ];

  const SkillBar = ({ skill, delay = 0 }) => {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true }}
        className="mb-4"
      >
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {skill.name}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {skill.level}%
          </span>
        </div>
        <div className="skill-bar">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            transition={{ duration: 1, delay: delay + 0.2 }}
            viewport={{ once: true }}
            className="skill-progress"
          />
        </div>
      </motion.div>
    );
  };

  const CircularSkill = ({ skill, index }) => {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (skill.level / 100) * circumference;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
        className="flex flex-col items-center"
      >
        <div className="relative w-24 h-24 mb-3">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-gray-200 dark:text-dark-700"
            />
            <motion.circle
              cx="50"
              cy="50"
              r={radius}
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={strokeDasharray}
              initial={{ strokeDashoffset: circumference }}
              whileInView={{ strokeDashoffset }}
              transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
              viewport={{ once: true }}
              className={`${skill.color} transition-all duration-300`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
              {skill.level}%
            </span>
          </div>
        </div>
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 text-center">
          {skill.name}
        </span>
      </motion.div>
    );
  };

  return (
    <section id="skills" className="section-padding bg-white dark:bg-dark-900">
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
              My <span className="text-gradient">Skills</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Here are the technologies and tools I work with to bring ideas to life
            </p>
          </motion.div>

          {/* Programming Languages - Circular Progress */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-gray-100">
              Programming Languages
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 justify-items-center">
              {programmingLanguages.map((skill, index) => (
                <CircularSkill key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </motion.div>

          {/* Skill Categories */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-gray-100">
              Technical Skills
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {skillCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.title}
                  variants={itemVariants}
                  className="card p-6"
                >
                  <div className="flex items-center mb-6">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} text-white mr-4`}>
                      {category.icon}
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      {category.title}
                    </h4>
                  </div>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <SkillBar
                        key={skill.name}
                        skill={skill}
                        delay={categoryIndex * 0.2 + skillIndex * 0.1}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Additional Skills */}
          <motion.div variants={itemVariants} className="mt-16">
            <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-gray-100">
              Additional Expertise
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: <Code className="w-6 h-6" />, title: 'Clean Code', desc: 'Writing maintainable and scalable code' },
                { icon: <Palette className="w-6 h-6" />, title: 'UI/UX Design', desc: 'Creating intuitive user experiences' },
                { icon: <Database className="w-6 h-6" />, title: 'Data Modeling', desc: 'Designing efficient database schemas' },
                { icon: <Globe className="w-6 h-6" />, title: 'Web Performance', desc: 'Optimizing for speed and efficiency' }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -5 }}
                  className="text-center p-6 bg-gray-50 dark:bg-dark-800 rounded-lg"
                >
                  <div className="flex justify-center mb-4 text-primary-600 dark:text-primary-400">
                    {item.icon}
                  </div>
                  <h4 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {item.desc}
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

export default Skills;
