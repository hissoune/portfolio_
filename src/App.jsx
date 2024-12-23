import React, { useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "tailwindcss/tailwind.css";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaDocker, FaGitAlt, FaPython, FaGithub, FaBootstrap, FaVuejs, FaLaravel, FaSymfony, FaUbuntu, FaLinkedin, FaEnvelope, FaPhone, FaPhp } from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiPostgresql, SiTypescript, SiExpress, SiNestjs, SiJira,SiMysql  } from 'react-icons/si';
import { AiOutlineHome, AiOutlineProject, AiOutlineUser, AiOutlineBulb, AiOutlineMail } from "react-icons/ai";
import { RiNextjsFill } from "react-icons/ri";

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

const App = () => {

  const [isOpen, setIsOpen] = useState(false);

  const projects = [
    {
      name: "Service de communication instantané",
      description: "Concevoir et développer un service de chat performant, évolutif et sécurisé, avec une architecture client-serveur et un service IAM pour la gestion des identités.",
      image: "https://maghreb.simplonline.co/_next/image?url=https%3A%2F%2Fsimplonline-v3-prod.s3.eu-west-3.amazonaws.com%2Fmedia%2Fimage%2Fpng%2Fdesign-sans-titre-1-671f5e1463df3516901893.png&w=1280&q=75",
      github: 'https://github.com/hissoune/Service_de_Communication_Backend.git'
    },
    {
      name: "Sportify",
      description: "Système de gestion des inscriptions à des événements sportifs",
      image: "https://i.pinimg.com/236x/4c/c6/c6/4cc6c65210c2c618bd24a047d0d7f189.jpg",
      github: 'https://github.com/hissoune/sportify_backend.git'
    },
    {
      name: "CinéManager",
      description: "Cette application permettra de gérer les films, les réservations, les salles, les séances et les places disponibles.",
      image: "https://maghreb.simplonline.co/_next/image?url=https%3A%2F%2Fsimplonline-v3-prod.s3.eu-west-3.amazonaws.com%2Fmedia%2Fimage%2Fpng%2Fcinemanager-66eb48ee2f963980411802.png&w=1280&q=75",
      github: 'https://github.com/hissoune/CinemaManagementV2.git'
    },
    {
      name: "Cinematy SIRH",
      description: "Cinematy souhaite moderniser ses processus RH grâce à une application web SIRH",
      image: "https://maghreb.simplonline.co/_next/image?url=https%3A%2F%2Fsimplonline-v3-prod.s3.eu-west-3.amazonaws.com%2Fmedia%2Fimage%2Fjpg%2Flogiciels-sirh-768x513-6755e6e445e7a553610741.jpg&w=1280&q=75",
      github: 'https://github.com/hissoune/monorepoEmployee.git'
    },
    {
      name: "DigiMenu",
      description: "DigiCodes est une start-up spécialisée dans la création de solutions SaaS innovantes et révolutionnaires",
      image: "https://maghreb.simplonline.co/_next/image?url=https%3A%2F%2Fsimplonline-v3-prod.s3.eu-west-3.amazonaws.com%2Fmedia%2Fimage%2Fpng%2Felectro-maroc-3-65d1f9452d1c3030867618.png&w=1280&q=75",
      github: 'https://github.com/hissoune/DigiMenu.git'
    },
    {
      name: "habit tracker",
      description: "MyHabit is a platform designed to help individuals form better habits through accountability and friendly competition. Users can create habit goals, join challenges, and track their progress, either solo or with a team.",
      image: "https://i.pinimg.com/736x/43/f9/17/43f917a9f6c982325e90737f3f95c4aa.jpg",
      github: 'https://github.com/hissoune/Cources-management.git'
    }
  ];

  const NavItem = ({ icon, label, link, onClick }) => (
    <li className="relative group flex items-center">
      <a
        href={link}
        onClick={onClick}
        className="flex items-center gap-2 transition-transform duration-300 hover:scale-105"
      >
        <span className="text-indigo-400 group-hover:animate-pulse text-2xl">
          {icon}
        </span>
        {label}
      </a>
      <span className="absolute left-0 bottom-[-2px] w-0 h-[2px] bg-gradient-to-r from-indigo-400 to-purple-400 transition-all duration-300 group-hover:w-full"></span>
    </li>
  );

  return (
    <div className="font-sans bg-gray-900 text-white min-h-screen">
      {/* Navbar */}
      <motion.nav
        className="flex justify-between items-center px-10 py-2 fixed w-full top-0 bg-gray-800 shadow-lg z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Logo */}
        <div className="group w-24 h-20 relative">
          <div className="w-full h-full transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
            <img
              className="w-full h-full"
              src="./khalid-hissoune-high-resolution-logo-transparent.png"
              alt="Khalid Hissoune Logo"
            />
          </div>
          <div
            className="absolute inset-0 rounded-full border-4 border-indigo-400 group-hover:border-purple-400 transition-colors duration-500"
          ></div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-lg font-semibold">
          <NavItem
            icon={<AiOutlineHome />}
            label="Home"
            link="#home"
          />
          <NavItem
            icon={<AiOutlineProject />}
            label="Projects"
            link="#projects"
          />
          <NavItem
            icon={<AiOutlineUser />}
            label="About"
            link="#about"
          />
          <NavItem
            icon={<AiOutlineBulb />}
            label="Skills"
            link="#skills"
          />
          <NavItem
            icon={<AiOutlineMail />}
            label="Contact"
            link="#contact"
          />
        </ul>

        {/* Burger Menu */}
        <div
          className="md:hidden flex flex-col justify-center items-center cursor-pointer space-y-1 z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          <motion.div
            className="w-8 h-1 bg-indigo-400 rounded-sm"
            animate={{
              rotate: isOpen ? 45 : 0,
              y: isOpen ? 6 : 0,
            }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="w-8 h-1 bg-indigo-400 rounded-sm"
            animate={{
              opacity: isOpen ? 0 : 1,
            }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="w-8 h-1 bg-indigo-400 rounded-sm"
            animate={{
              rotate: isOpen ? -45 : 0,
              y: isOpen ? -6 : 0,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Mobile Menu */}
        <motion.ul
          className={`${isOpen ? "flex" : "hidden"
            } flex-col items-center absolute top-20 left-0 w-full bg-gray-800 text-lg font-semibold space-y-6 py-6 z-40`}
          initial={{ opacity: 0, y: -50 }}
          animate={{
            opacity: isOpen ? 1 : 0,
            y: isOpen ? 0 : -50,
          }}
          transition={{ duration: 0.3 }}
        >
          <NavItem
            icon={<AiOutlineHome />}
            label="Home"
            link="#home"
            onClick={() => setIsOpen(false)}
          />
          <NavItem
            icon={<AiOutlineProject />}
            label="Projects"
            link="#projects"
            onClick={() => setIsOpen(false)}
          />
          <NavItem
            icon={<AiOutlineUser />}
            label="About"
            link="#about"
            onClick={() => setIsOpen(false)}
          />
          <NavItem
            icon={<AiOutlineBulb />}
            label="Skills"
            link="#skills"
            onClick={() => setIsOpen(false)}
          />
          <NavItem
            icon={<AiOutlineMail />}
            label="Contact"
            link="#contact"
            onClick={() => setIsOpen(false)}
          />
        </motion.ul>
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className="h-[70vh] md:h-[50vh] flex flex-col justify-center items-center text-center bg-cover bg-hero-pattern px-4"
        style={{
          backgroundImage:
            "linear-gradient(rgba(80, 110, 130, 0.5), rgba(0, 100, 0, 0.1)), url('https://earthsky.org/upl/2023/01/Jeremy-Likness_Hyades-and-Pleiades-with-Mars_Monroe-WA_2023-jan-08-800x589.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Heading */}
        <motion.h1
          className="text-3xl md:text-5xl lg:text-7xl font-bold text-indigo-400 leading-tight"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          Welcome to My Portfolio
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-sm md:text-lg lg:text-2xl mt-4 text-gray-300 max-w-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          A Developer Passionate About Building the Future
        </motion.p>

        {/* Call-to-action button */}
        <motion.a
          href="#projects"
          className="mt-6 md:mt-8 bg-indigo-500 text-white py-2 px-5 md:py-3 md:px-6 text-sm md:text-base lg:text-lg rounded-full shadow-lg hover:bg-indigo-600 transition duration-300"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          Explore My Work
        </motion.a>
      </section>

      <section id="projects" className="py-32 bg-gray-900">
        <div className="container mx-auto px-10">
          <h2 className="text-4xl font-bold text-center text-indigo-400 mb-10 ">
            My Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105  border border-gray-700 hover:border-indigo-400   transition-transform duration-300"
                whileHover={{ scale: 1.05 }}
              >
                <div
                  className="h-40 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${project.image})`,
                  }}
                ></div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-indigo-400">
                    {project.name}
                  </h3>
                  <p className="text-gray-400 mt-2">
                    {project.description}
                  </p>
                  <a
                    href={`${project.github}`}
                    className="text-indigo-400 mt-4 block hover:underline"
                  >
                    View Github
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-gray-800">
        <div className="container mx-auto px-10 text-center">
          <motion.h2
            className="text-4xl font-bold text-indigo-400 mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            About Me
          </motion.h2>
          <motion.img
            src="./143531795.jpg"
            alt="Khalid"
            className="rounded-full mx-auto mb-6 border-2 hover:border-indigo-400 transition-all duration-300"
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          />
          <p className="text-lg text-gray-300">
            Hi! I'm Khalid, a passionate developer with experience in creating
            user-friendly web applications. I specialize in React, Node.js,
            MongoDB, and modern web technologies. Here's a bit of my story: "I believe that the future of development lies in using the right tools to solve the problems of tomorrow. My passion for code has led me to continuously learn and evolve, and I am excited about the opportunity to make a difference in the world through technology."
          </p>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 bg-gray-800">
        <div className="container mx-auto px-10 text-center">
          <motion.h2
            className="text-4xl font-bold text-indigo-400 mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Experience
          </motion.h2>
          <div className="bg-gray-700 p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-indigo-400 mb-4">Fullstack Web Development Intern - Ecowatt (2024, 2 months)</h3>
            <h4 className="text-xl font-semibold text-gray-300 mb-2">Projects:</h4>
            <ul className="list-disc pl-5 text-gray-400">
              <li>
                <strong>E-Shop:</strong> Specialized tools for solar energy, built with Laravel and ReactJs.
              </li>
              <li>
                <strong>ABC-Solotrions:</strong> A consultation and installation service for solar energy projects, showcasing completed works and their locations.
              </li>
            </ul>
          </div>
        </div>
      </section>


      {/* Skills Section */}
      <section id="skills" className="py-32 bg-gray-900">
        <div className="container mx-auto px-10 text-center">
          {/* Section Heading */}
          <motion.h2
            className="text-4xl font-bold text-indigo-400 mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            My Skills
          </motion.h2>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              { Icon: FaHtml5, label: "HTML5" },
              { Icon: FaCss3Alt, label: "CSS3" },
              { Icon: FaBootstrap, label: "Bootstrap" },
              { Icon: SiTailwindcss, label: "Tailwind CSS" },
              { Icon: FaJs, label: "JavaScript" },
              { Icon: FaPhp , label: "php" },
              { Icon: FaLaravel, label: "Laravel" },
              { Icon: FaSymfony, label: "Symfony" },
              { Icon: FaNodeJs, label: "Node.js" },
              { Icon: FaReact, label: "React" },
              { Icon: FaVuejs, label: "Vue.js" },
              { Icon: SiTypescript, label: "TypeScript" },
              { Icon: SiExpress, label: "Express.js" },
              { Icon: SiNestjs, label: "NestJS" },
              { Icon: RiNextjsFill, label: "NextJS" },
              { Icon: FaGitAlt, label: "Git" },
              { Icon: FaGithub, label: "GitHub" },
              { Icon: FaUbuntu, label: "Ubuntu" },
              { Icon: FaDocker, label: "Docker" },
              { Icon: FaPython, label: "Python" },
              { Icon: SiMongodb, label: "MongoDB" },
              { Icon: SiPostgresql, label: "PostgreSQL" },
              { Icon: SiMysql , label: "MySQL " },
              { Icon: SiJira, label: "Jira" },
            ].map(({ Icon, label }, index) => (
              <motion.div
                key={index}
                className="group flex flex-col items-center justify-center p-5 bg-gray-800 rounded-xl border border-gray-700 hover:border-indigo-400 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
              >
                {/* Skill Icon */}
                <div className="text-indigo-400 group-hover:text-indigo-600 transition-colors duration-300 text-4xl">
                  <Icon />
                </div>

                {/* Skill Label */}
                <span className="mt-3 text-sm text-gray-300 group-hover:text-white font-medium transition-colors duration-300">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="py-32 bg-gray-900">
        <div className="container mx-auto px-10">
          <h2 className="text-4xl font-bold text-center text-indigo-400 mb-10 ">
            Contact Me
          </h2>
          <form className="max-w-lg mx-auto">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 mb-4 bg-gray-800 text-white rounded-md"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 mb-4 bg-gray-800 text-white rounded-md"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full p-3 mb-4 bg-gray-800 text-white rounded-md"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-indigo-500 py-3 rounded-md text-white hover:bg-indigo-600 transition duration-300"
            >
              Send Message
            </button>
          </form>
          <div className="flex justify-center mt-6 text-2xl text-gray-400">
            <a
              href="https://github.com/hissoune"
              target="_blank"
              rel="noopener noreferrer"
              className="mx-4 hover:text-indigo-400"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/khalid-hissoune/"
              target="_blank"
              rel="noopener noreferrer"
              className="mx-4 hover:text-indigo-400"
            >
              <FaLinkedin />
            </a>
            <a href="khalidhissoune962@gmail.com" className="mx-4 hover:text-indigo-400">
              <FaEnvelope />
            </a>
            <a href="tel:+112 6 90 06 32 35" className="mx-4 hover:text-indigo-400">
              <FaPhone />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-5 bg-gray-800 text-center text-gray-500">
        © 2024 Khalid Hissoune. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
