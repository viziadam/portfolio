// import React from 'react';
// import { Link } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { 
//   FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaPython, 
//   FaLinux, FaArrowRight, FaStar, FaRocket, FaCode, FaChartLine, 
//   FaPaintBrush, FaCloud , FaGithub
// } from 'react-icons/fa';
// import { 
//   SiDjango, SiTailwindcss, SiJavascript, SiFirebase, SiOpenai, 
//   SiGooglegemini, SiVercel , SiNetlify
// } from 'react-icons/si';

// // Components
// import PageLayout from '../components/layout/PageLayout';
// import Section from '../components/layout/Section';
// import Container from '../components/layout/Container';
// import Button from '../components/ui/Button';
// import Card from '../components/ui/Card';

// // Animation variants
// const fadeInUp = {
//   initial: { opacity: 0, y: 50 },
//   animate: { opacity: 1, y: 0 },
//   transition: { duration: 0.8 }
// };

// const staggerContainer = {
//   animate: {
//     transition: {
//       staggerChildren: 0.1
//     }
//   }
// };

// const Home = () => {
//   const technologies = [
//     { icon: FaReact, name: 'React', color: 'text-blue-500' },
//     { icon: SiJavascript, name: 'JavaScript', color: 'text-yellow-500' },
//     { icon: FaHtml5, name: 'HTML5', color: 'text-orange-500' },
//     { icon: FaCss3Alt, name: 'CSS3', color: 'text-blue-600' },
//     { icon: SiTailwindcss, name: 'Tailwind', color: 'text-cyan-500' },
//     { icon: FaPython, name: 'Python', color: 'text-blue-600' },
//     { icon: SiDjango, name: 'Django', color: 'text-green-600' },
//     { icon: SiFirebase, name: 'Firebase', color: 'text-yellow-600' },
//     { icon: FaNodeJs, name: 'Node.js', color: 'text-green-500' },
//     { icon: SiOpenai, name: 'OpenAI', color: 'text-green-700' },
//     { icon: SiGooglegemini, name: 'Gemini', color: 'text-purple-500' },
//     { icon: FaLinux, name: 'Linux', color: 'text-orange-600' },
//     { icon: FaGithub, name: 'Github', color: 'text-black' },
//     { icon: SiVercel, name: 'Vercel', color: 'text-gray-600' },
//     { icon: SiNetlify, name: 'Netlify', color: 'text-blue-600' },
//   ];

//   const services = [
//     {
//       icon: FaCode,
//       title: 'Full-Stack Development',
//       description: 'Modern web applications with React, Django & Firebase',
//       color: 'text-blue-500'
//     },
//     {
//       icon: FaChartLine,
//       title: 'SEO & Digital Marketing',
//       description: 'Data-driven strategies to boost online presence',
//       color: 'text-green-500'
//     },
//     {
//       icon: FaPaintBrush,
//       title: 'UI/UX Design',
//       description: 'Beautiful, user-friendly interfaces that convert',
//       color: 'text-purple-500'
//     },
//     {
//       icon: FaCloud,
//       title: 'Cloud Solutions',
//       description: 'Scalable cloud infrastructure and deployment',
//       color: 'text-orange-500'
//     }
//   ];

//   return (
//     <PageLayout
//       title="Home"
//       description="Dhruv Patel - Full-Stack Developer & Digital Marketing Expert. Building modern web applications and helping brands grow online."
//       keywords={['full-stack developer', 'digital marketing', 'web development', 'React', 'Django', 'SEO']}
//     >
//       {/* Hero Section */}
//       <Section variant="fullHeight" className="relative overflow-hidden">
//         {/* Animated Background Elements */}
//         <div className="absolute inset-0 overflow-hidden pointer-events-none">
//           <motion.div
//             className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full opacity-20 blur-xl"
//             animate={{ 
//               scale: [1, 1.2, 1],
//               rotate: [0, 180, 360],
//               x: [0, 30, 0],
//               y: [0, -30, 0]
//             }}
//             transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
//           />
//           <motion.div
//             className="absolute top-40 right-20 w-32 h-32 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full opacity-20 blur-xl"
//             animate={{ 
//               scale: [1.2, 1, 1.2],
//               rotate: [360, 180, 0],
//               x: [0, -40, 0],
//               y: [0, 40, 0]
//             }}
//             transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
//           />
//           <motion.div
//             className="absolute bottom-40 left-1/4 w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 blur-xl"
//             animate={{ 
//               scale: [1, 1.5, 1],
//               rotate: [0, 360, 0],
//               x: [0, 20, 0],
//               y: [0, -20, 0]
//             }}
//             transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
//           />
//         </div>

//         <Container>
//           <div className="relative z-10 text-center">
//             {/* Badge */}
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="mb-6"
//           >
//             <div className="flex items-center justify-center gap-2 mb-4">
//               <FaStar className="text-yellow-400 text-xl animate-pulse" />
//               <span className="text-sm font-medium bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
//                 Full-Stack Developer & Digital Marketer
//               </span>
//               <FaStar className="text-yellow-400 text-xl animate-pulse" />
//             </div>
//           </motion.div>

//             {/* Main Heading */}
//           <motion.h1 
//             className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight"
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//           >
//             <span className="bg-gradient-to-r from-lightText to-gray-600 dark:from-darkText dark:to-gray-400 bg-clip-text text-transparent">
//               Welcome to
//             </span>
//             <br />
//             <span className="bg-gradient-to-r from-lightAccent via-purple-500 to-pink-500 dark:from-darkAccent dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent animate-gradient-x">
//               My Portfolio
//             </span>
//           </motion.h1>

//             {/* Description */}
//           <motion.p 
//             className="text-xl md:text-2xl lg:text-3xl max-w-4xl mx-auto mb-8 leading-relaxed font-light"
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.6 }}
//           >
//             I'm a <span className="font-semibold text-lightAccent dark:text-darkAccent">software engineer</span> & 
//             <span className="font-semibold text-lightAccent dark:text-darkAccent"> digital marketing expert</span>. 
//             <br />
//             I build modern web apps and help brands grow online.
//           </motion.p>

//             {/* CTA Buttons */}
//           <motion.div
//             className="flex flex-col sm:flex-row gap-4 justify-center items-center"
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.8 }}
//           >
//               <Button as={Link} to="/projects" size="lg" className="group">
//                 View My Work
//               <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
//               </Button>
//               <Button variant="outline" as={Link} to="/contact" size="lg">
//                 Get In Touch
//               </Button>
//           </motion.div>
//           </div>
//         </Container>
//       </Section>

//       {/* Technologies Section */}
//       <Section>
//         <Container>
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl md:text-4xl font-bold mb-4 text-lightAccent dark:text-darkAccent">
//               Technologies I Work With
//             </h2>
//             <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
//               Modern tools and frameworks for building exceptional digital experiences
//             </p>
//           </motion.div>

//           <motion.div
//             variants={staggerContainer}
//             initial="initial"
//             whileInView="animate"
//         viewport={{ once: true }}
//             className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
//           >
//             {technologies.map((tech, index) => (
//               <motion.div
//                 key={tech.name}
//                 variants={fadeInUp}
//                 whileHover={{ scale: 1.1, y: -5 }}
//                 className="text-center group"
//               >
//                 <Card variant="glass" className="p-6 hover:bg-white/30 dark:hover:bg-gray-800/70 transition-all duration-300">
//                   <tech.icon className={`text-4xl mb-3 mx-auto ${tech.color} group-hover:scale-110 transition-transform`} />
//                   <h3 className="font-semibold text-sm">{tech.name}</h3>
//                 </Card>
//               </motion.div>
//             ))}
//           </motion.div>
//         </Container>
//       </Section>

//       {/* Services Section */}
//       <Section className="bg-white/5 dark:bg-gray-900/20">
//         <Container>
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             viewport={{ once: true }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-3xl md:text-4xl font-bold mb-4 text-lightAccent dark:text-darkAccent">
//               What I Do
//             </h2>
//             <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
//               Comprehensive solutions for modern digital needs
//             </p>
//           </motion.div>

//           <motion.div
//             variants={staggerContainer}
//             initial="initial"
//             whileInView="animate"
//             viewport={{ once: true }}
//             className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
//           >
//             {services.map((service, index) => (
//               <motion.div
//                 key={service.title}
//                 variants={fadeInUp}
//                 whileHover={{ y: -10 }}
//                 className="group"
//               >
//                 <Card className="p-6 text-center h-full">
//                   <service.icon className={`text-4xl mb-4 mx-auto ${service.color} group-hover:scale-110 transition-transform`} />
//                   <h3 className="text-xl font-bold mb-3 text-lightAccent dark:text-darkAccent">
//                     {service.title}
//                   </h3>
//                   <p className="text-gray-600 dark:text-gray-400">
//                     {service.description}
//                   </p>
//                 </Card>
//               </motion.div>
//             ))}
//           </motion.div>
//         </Container>
//       </Section>

//       {/* CTA Section */}
//       <Section>
//         <Container>
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: true }}
//             className="text-center"
//           >
//             <Card variant="elevated" className="p-8 md:p-12">
//               <h2 className="text-3xl md:text-4xl font-bold mb-4 text-lightAccent dark:text-darkAccent">
//                 Ready to Start Your Project?
//               </h2>
//               <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
//                 Let's work together to bring your ideas to life. I'm here to help you build something amazing.
//               </p>
//               <div className="flex flex-col sm:flex-row gap-4 justify-center">
//                 <Button as={Link} to="/contact" size="lg" className="group">
//                   <FaRocket className="mr-2 group-hover:animate-bounce" />
//                   Start Your Project
//                 </Button>
//                 <Button variant="outline" as={Link} to="/about" size="lg">
//                   Learn More About Me
//                 </Button>
//               </div>
//             </Card>
//           </motion.div>
//         </Container>
//       </Section>
//     </PageLayout>
//   );
// };

// export default Home;



// import React from 'react';
// import { Link } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { 
//   FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaPython, 
//   FaLinux, FaArrowRight, FaStar, FaCode, FaChartLine, 
//   FaPaintBrush, FaCloud, FaGithub
// } from 'react-icons/fa';
// import { 
//   SiDjango, SiTailwindcss, SiJavascript, SiFirebase, SiOpenai, 
//   SiGooglegemini, SiVercel, SiNetlify
// } from 'react-icons/si';

// // Components
// import PageLayout from '../components/layout/PageLayout';
// import Section from '../components/layout/Section';
// import Container from '../components/layout/Container';
// import Button from '../components/ui/Button';
// import Card from '../components/ui/Card';

// const fadeInUp = {
//   initial: { opacity: 0, y: 20 },
//   animate: { opacity: 1, y: 0 },
//   transition: { duration: 0.6 }
// };

// const staggerContainer = {
//   animate: { transition: { staggerChildren: 0.1 } }
// };

// const Home = () => {
//   const technologies = [
//     { icon: FaReact, name: 'React', color: 'text-neonGreen' },
//     { icon: SiJavascript, name: 'JavaScript', color: 'text-neonGreen' },
//     { icon: FaHtml5, name: 'HTML5', color: 'text-neonGreen' },
//     { icon: FaCss3Alt, name: 'CSS3', color: 'text-neonGreen' },
//     { icon: SiTailwindcss, name: 'Tailwind', color: 'text-neonGreen' },
//     { icon: FaPython, name: 'Python', color: 'text-neonGreen' },
//     { icon: SiDjango, name: 'Django', color: 'text-neonGreen' },
//     { icon: SiFirebase, name: 'Firebase', color: 'text-neonGreen' },
//     { icon: FaNodeJs, name: 'Node.js', color: 'text-neonGreen' },
//     { icon: SiOpenai, name: 'OpenAI', color: 'text-neonGreen' },
//     { icon: SiGooglegemini, name: 'Gemini', color: 'text-neonGreen' },
//     { icon: FaLinux, name: 'Linux', color: 'text-neonGreen' },
//   ];

//   const services = [
//     { icon: FaCode, title: 'Full-Stack Development', description: 'Modern web applications with React, Django & Firebase', color: 'text-neonGreen' },
//     { icon: FaChartLine, title: 'SEO & Digital Marketing', description: 'Data-driven strategies to boost online presence', color: 'text-neonGreen' },
//     { icon: FaPaintBrush, title: 'UI/UX Design', description: 'Beautiful, user-friendly interfaces that convert', color: 'text-neonGreen' },
//     { icon: FaCloud, title: 'Cloud Solutions', description: 'Scalable cloud infrastructure and deployment', color: 'text-neonGreen' }
//   ];

//   return (
//     <PageLayout title="Home" className="bg-black">
//       {/* Hero Section */}
//       <Section variant="fullHeight" className="relative overflow-hidden bg-black">
//         {/* Pontrács háttér - a világoskékhez igazított áttetszőséggel */}
//         <div 
//           className="absolute inset-0 opacity-10 pointer-events-none" 
//           style={{ 
//             backgroundImage: 'radial-gradient(#06b6d4 0.5px, transparent 0.5px)', 
//             backgroundSize: '30px 30px' 
//           }}
//         ></div>

//         <Container>
//           <div className="relative z-10 text-left">
//             <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 mb-8">
//               <div className="h-2 w-2 rounded-full bg-[#06b6d4] animate-pulse shadow-[0_0_8px_#06b6d4]" />
//               <span className="font-mono text-xs tracking-[0.3em] text-[#06b6d4] uppercase">System Online: V4.2.0</span>
//             </motion.div>

//             {/* TRANSYLTECH Cím - Világoskék felirat és keret */}
//             <motion.div
//               className="inline-block  p-4 md:p-6 mb-8"
//               initial={{ opacity: 0, scale: 0.9 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.8 }}
//             >
//               <motion.h1 
//                 className="text-6xl md:text-9xl font-black mb-8 leading-none tracking-tighter uppercase"
//                 style={{ 
//                 color: 'transparent', // A betű belseje átlátszó
//                 WebkitTextStroke: '2px #06b6d4', // Világoskék körvonal
//                 textShadow: '0 0 15px rgba(6, 182, 212, 0.3)' // Enyhe ragyogás a kéknek
//                 }}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8 }}
//               >
//                  TRANSYLTECH
//               </motion.h1>
//             </motion.div>

//             <motion.p className="text-gray-400 text-xl max-w-2xl mb-10 font-light leading-relaxed">
//               Software engineer & digital marketing expert. Building modern web apps and helping brands grow online.
//             </motion.p>

//             <div className="flex flex-col sm:flex-row gap-4">
//               {/* Első gomb: Világoskék háttér, szürke szöveg (text-gray-700), kerekített */}
//               <Button as={Link} to="/projects" className="bg-[#06b6d4] hover:bg-[#0891b2] text-gray-700 rounded-xl px-10 py-4 font-bold uppercase tracking-widest group border-none">
//                 View My Work <FaArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
//               </Button>
//               {/* Második gomb: Outline, szürke szöveg (text-gray-400), kerekített */}
//               <Button variant="outline" as={Link} to="/contact" className="border-[#06b6d4] text-[#06b6d4] hover:bg-[#06b6d4] hover:text-gray-700 rounded-xl px-10 py-4 font-bold uppercase tracking-widest transition-all duration-300">
//                 Get In Touch
//               </Button>
//             </div>
//           </div>
//         </Container>
//       </Section>

//       {/* Technologies Section */}
//       <Section className="bg-black border-t border-white/5">
//         <Container>
//           <div className="mb-12 border-l-2 border-[#06b6d4] pl-6">
//              <h2 className="text-gray-500 font-mono text-xs uppercase tracking-[0.4em]">Stack</h2>
//           </div>
//           <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
//             {technologies.map((tech) => (
//               <Card key={tech.name} className="bg-transparent border border-white/5 p-8 rounded-xl hover:bg-[#06b6d4]/5 transition-all group" hover={false}>
//                 <tech.icon className={`text-3xl mb-4 mx-auto text-[#06b6d4] group-hover:scale-110 transition-transform`} />
//                 <h3 className="text-center font-mono text-xs uppercase tracking-widest text-gray-400">{tech.name}</h3>
//               </Card>
//             ))}
//           </motion.div>
//         </Container>
//       </Section>

//       {/* Services Section */}
//       <Section className="bg-black">
//         <Container>
//           <div className="mb-12 border-l-2 border-[#06b6d4] pl-6">
//              <h2 className="text-gray-500 font-mono text-xs uppercase tracking-[0.4em]">Services</h2>
//           </div>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {services.map((service) => (
//               <Card key={service.title} className="bg-[#050505] border border-white/5 p-10 rounded-xl hover:bg-[#0a0a0a] transition-all" hover={false}>
//                 <service.icon className="text-[#06b6d4] text-3xl mb-6" />
//                 <h3 className="text-white text-xl font-bold mb-4">{service.title}</h3>
//                 <p className="text-gray-500 text-sm">{service.description}</p>
//               </Card>
//             ))}
//           </div>
//         </Container>
//       </Section>
//     </PageLayout>
//   );
// };

// export default Home;

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaPython, 
  FaLinux, FaArrowRight, FaCode, FaChartLine, 
  FaPaintBrush, FaCloud
} from 'react-icons/fa';
import { 
  SiDjango, SiTailwindcss, SiJavascript, SiFirebase, SiOpenai, 
  SiGooglegemini
} from 'react-icons/si';

import PageLayout from '../components/layout/PageLayout';
import Section from '../components/layout/Section';
import Container from '../components/layout/Container';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

const Home = () => {
  const technologies = [
    { icon: FaReact, name: 'React' },
    { icon: SiJavascript, name: 'JavaScript' },
    { icon: FaHtml5, name: 'HTML5' },
    { icon: FaCss3Alt, name: 'CSS3' },
    { icon: SiTailwindcss, name: 'Tailwind' },
    { icon: FaPython, name: 'Python' },
    { icon: SiDjango, name: 'Django' },
    { icon: SiFirebase, name: 'Firebase' },
    { icon: FaNodeJs, name: 'Node.js' },
    { icon: SiOpenai, name: 'OpenAI' },
    { icon: SiGooglegemini, name: 'Gemini' },
    { icon: FaLinux, name: 'Linux' },
  ];

  const services = [
    { icon: FaCode, title: 'Full-Stack Development', description: 'Modern web applications with React, Django & Firebase' },
    { icon: FaChartLine, title: 'SEO & Digital Marketing', description: 'Data-driven strategies to boost online presence' },
    { icon: FaPaintBrush, title: 'UI/UX Design', description: 'Beautiful, user-friendly interfaces that convert' },
    { icon: FaCloud, title: 'Cloud Solutions', description: 'Scalable cloud infrastructure and deployment' }
  ];

  return (
    <PageLayout title="Home" className="bg-white dark:bg-black transition-colors duration-500">
      {/* Hero Section */}
      <Section variant="fullHeight" className="relative overflow-hidden bg-white dark:bg-black">
        <div 
          className="absolute inset-0 opacity-[0.15] dark:opacity-10 pointer-events-none" 
          style={{ 
            backgroundImage: 'radial-gradient(#06b6d4 0.5px, transparent 0.5px)', 
            backgroundSize: '30px 30px' 
          }}
        ></div>

        <Container>
          <div className="relative z-10 text-left">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 mb-8">
              <div className="h-2 w-2 rounded-full bg-[#06b6d4] animate-pulse shadow-[0_0_8px_#06b6d4]" />
              <span className="font-mono text-xs tracking-[0.3em] text-[#06b6d4] uppercase">System Online: V4.2.0</span>
            </motion.div>

            {/* TRANSYLTECH Cím - Üreges betűk stílusa */}
            <div className="mb-8">
              <motion.h1 
                className="text-6xl md:text-9xl font-black leading-none tracking-tighter uppercase"
                style={{ 
                  color: 'transparent',
                  WebkitTextStroke: '2px #06b6d4',
                  textShadow: '0 0 15px rgba(6, 182, 212, 0.3)'
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                TRANSYLTECH
              </motion.h1>
            </div>

            <motion.p className="text-gray-600 dark:text-gray-400 text-xl max-w-2xl mb-10 font-light leading-relaxed">
              Software engineer & digital marketing expert. Building modern web apps and helping brands grow online.
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button as={Link} to="/projects" className="bg-[#06b6d4] hover:bg-[#0891b2] text-gray-700 rounded-xl px-10 py-4 font-bold uppercase tracking-widest group border-none shadow-lg shadow-cyan-500/20 transition-all duration-300">
                View My Work <FaArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
              <Button variant="outline" as={Link} to="/contact" className="border-[#06b6d4] text-[#06b6d4] hover:bg-[#06b6d4] hover:text-gray-700 rounded-xl px-10 py-4 font-bold uppercase tracking-widest transition-all duration-300 shadow-lg shadow-transparent hover:shadow-cyan-500/10">
                Get In Touch
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Technologies Section */}
      <Section className="bg-gray-50 dark:bg-black border-t border-gray-200 dark:border-white/5 transition-colors duration-500">
        <Container>
          <div className="mb-12 border-l-2 border-[#06b6d4] pl-6">
             <h2 className="text-gray-400 dark:text-gray-500 font-mono text-xs uppercase tracking-[0.4em]">Stack</h2>
          </div>
          <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {technologies.map((tech) => (
              <Card 
                key={tech.name} 
                className="bg-white dark:bg-[#111111] border border-gray-200 dark:border-white/10 p-8 rounded-xl hover:bg-[#06b6d4]/5 transition-all group shadow-sm dark:shadow-[0_4px_20px_rgba(0,0,0,0.5)]" 
                hover={false}
              >
                <tech.icon className={`text-3xl mb-4 mx-auto text-[#06b6d4] group-hover:scale-110 transition-transform`} />
                <h3 className="text-center font-mono text-xs uppercase tracking-widest text-gray-500 dark:text-gray-300">{tech.name}</h3>
              </Card>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Services Section */}
      <Section className="bg-white dark:bg-black transition-colors duration-500">
        <Container>
          <div className="mb-12 border-l-2 border-[#06b6d4] pl-6">
             <h2 className="text-gray-400 dark:text-gray-500 font-mono text-xs uppercase tracking-[0.4em]">Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <Card 
                key={service.title} 
                className="bg-gray-50 dark:bg-[#0f0f0f] border border-gray-200 dark:border-white/10 p-10 rounded-xl hover:bg-white dark:hover:bg-[#1a1a1a] transition-all shadow-sm dark:shadow-xl" 
                hover={false}
              >
                <service.icon className="text-[#06b6d4] text-3xl mb-6" />
                <h3 className="text-gray-900 dark:text-white text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{service.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </PageLayout>
  );
};

export default Home;