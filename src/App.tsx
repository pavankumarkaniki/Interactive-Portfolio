import {motion, useScroll, useSpring} from 'framer-motion'
import {ThemeProvider} from './context/ThemeContext'
import {Preloader} from './components/common/Preloader'
import {CustomCursor} from './components/common/CustomCursor'
import {Navbar} from './components/layout/Navbar'
import {Footer} from './components/layout/Footer'
import {HeroSection} from './components/sections/HeroSection'
import {AboutSection} from './components/sections/AboutSection'
import {ServicesSection} from './components/sections/ServicesSection'
import {ExpertiseSection} from './components/sections/ExpertiseSection'
import {TechStackSection} from './components/sections/TechStackSection'
import {ExperienceSection} from './components/sections/ExperienceSection'
import {ProjectsSection} from './components/sections/ProjectsSection'
import {ApproachSection} from './components/sections/ApproachSection'
import {CertificatesSection} from './components/sections/CertificatesSection'
import {ContactSection} from './components/sections/ContactSection'

function ScrollProgress() {
  const {scrollYProgress} = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="scroll-progress-bar"
      style={{scaleX}}
      aria-hidden="true"
    />
  )
}

function App() {
  return (
    <ThemeProvider>
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ExpertiseSection />
        <TechStackSection />
        <ExperienceSection />
        <ProjectsSection />
        <ApproachSection />
        <CertificatesSection />
        <ContactSection />
      </main>
      <Footer />
    </ThemeProvider>
  )
}

export default App
