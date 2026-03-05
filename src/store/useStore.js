import { create } from 'zustand'

const useStore = create((set, get) => ({
  // Loading
  isLoaded: false,
  setLoaded: () => set({ isLoaded: true }),

  // Instructions shown
  showInstructions: true,
  dismissInstructions: () => set({ showInstructions: false }),

  // Active panel (which portfolio section is open)
  activePanel: null,   // 'about' | 'projects' | 'skills' | 'resume' | 'contact' | 'game'
  setActivePanel: (panel) => set({ activePanel: panel }),
  closePanel: () => set({ activePanel: null }),

  // Player position (for minimap)
  playerPos: { x: 0, z: 0 },
  setPlayerPos: (x, z) => set({ playerPos: { x, z } }),

  // Player rotation (yaw, for minimap arrow)
  playerYaw: 0,
  setPlayerYaw: (yaw) => set({ playerYaw: yaw }),

  // Nearest interactive zone label
  nearbyZone: null,
  setNearbyZone: (zone) => set({ nearbyZone: zone }),

  // Game state
  gameHighScore: parseInt(localStorage.getItem('devIsland_highScore') || '0'),
  setGameHighScore: (score) => {
    localStorage.setItem('devIsland_highScore', score)
    set({ gameHighScore: score })
  },

  // Mobile controls
  isMobile: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent),
  mobileMove: { x: 0, y: 0 },
  setMobileMove: (x, y) => set({ mobileMove: { x, y } }),
}))

export default useStore
