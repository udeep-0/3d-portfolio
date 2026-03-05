import { AnimatePresence } from 'framer-motion'
import World from './3d/World'
import LoadingScreen from './components/LoadingScreen'
import Instructions from './components/Instructions'
import Minimap from './components/Minimap'
import HUD from './components/HUD'
import MobileControls from './components/MobileControls'
import SectionDock from './components/SectionDock'
import AboutPanel from './ui/AboutPanel'
import ProjectsPanel from './ui/ProjectsPanel'
import SkillsPanel from './ui/SkillsPanel'
import ResumePanel from './ui/ResumePanel'
import ContactPanel from './ui/ContactPanel'
import CoinCollector from './game/CoinCollector'
import useStore from './store/useStore'

function PanelRouter() {
  const activePanel = useStore(s => s.activePanel)

  return (
    <AnimatePresence mode="wait">
      {activePanel === 'about' && <AboutPanel key="about" />}
      {activePanel === 'projects' && <ProjectsPanel key="projects" />}
      {activePanel === 'skills' && <SkillsPanel key="skills" />}
      {activePanel === 'resume' && <ResumePanel key="resume" />}
      {activePanel === 'contact' && <ContactPanel key="contact" />}
      {activePanel === 'game' && <CoinCollector key="game" />}
    </AnimatePresence>
  )
}

export default function App() {
  const isLoaded = useStore(s => s.isLoaded)

  return (
    <div className="scanlines app-shell">
      <World />
      <LoadingScreen />

      {isLoaded && (
        <>
          <div className="ambient-overlay" />
          <Instructions />
          <HUD />
          <Minimap />
          <SectionDock />
          <MobileControls />
          <PanelRouter />
        </>
      )}
    </div>
  )
}
