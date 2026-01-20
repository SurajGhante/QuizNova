// Advanced animation system for Knowvia
class CelebrationAnimations {
  constructor() {
    this.canvas = document.getElementById("celebration-canvas")
    this.ctx = this.canvas.getContext("2d")
    this.particles = []
    this.animationId = null

    this.resizeCanvas()
    window.addEventListener("resize", () => this.resizeCanvas())
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight
  }

  // Confetti animation for correct answers
  triggerConfetti() {
    this.particles = []

    // Create confetti particles
    for (let i = 0; i < 150; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: -10,
        vx: (Math.random() - 0.5) * 10,
        vy: Math.random() * 3 + 2,
        color: this.getRandomColor(),
        size: Math.random() * 8 + 4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 15,
        gravity: 0.15,
        life: 1.0,
        decay: Math.random() * 0.02 + 0.01,
        shape: Math.random() > 0.5 ? "square" : "circle",
      })
    }

    this.animate()
    setTimeout(() => this.stopAnimation(), 4000)
  }

  // Star burst for perfect scores
  triggerStarBurst() {
    this.particles = []

    const centerX = this.canvas.width / 2
    const centerY = this.canvas.height / 2

    // Create multiple star bursts
    for (let burst = 0; burst < 3; burst++) {
      setTimeout(() => {
        for (let i = 0; i < 60; i++) {
          const angle = (i / 60) * Math.PI * 2
          const speed = Math.random() * 12 + 6

          this.particles.push({
            x: centerX + (Math.random() - 0.5) * 100,
            y: centerY + (Math.random() - 0.5) * 100,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: "#FFD700",
            size: Math.random() * 8 + 4,
            rotation: 0,
            rotationSpeed: 10,
            gravity: 0.1,
            life: 1.0,
            decay: 0.02,
            shape: "star",
          })
        }
      }, burst * 300)
    }

    this.animate()
    setTimeout(() => this.stopAnimation(), 6000)
  }

  // Fireworks for quiz completion
  triggerFireworks() {
    this.particles = []

    // Create multiple firework bursts
    for (let burst = 0; burst < 8; burst++) {
      setTimeout(() => {
        const x = Math.random() * this.canvas.width
        const y = Math.random() * this.canvas.height * 0.6 + 100

        for (let i = 0; i < 40; i++) {
          const angle = (i / 40) * Math.PI * 2
          const speed = Math.random() * 8 + 3

          this.particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: this.getRandomColor(),
            size: Math.random() * 6 + 3,
            rotation: 0,
            rotationSpeed: 0,
            gravity: 0.15,
            life: 1.0,
            decay: 0.025,
            shape: "circle",
            trail: [],
          })
        }
      }, burst * 600)
    }

    this.animate()
    setTimeout(() => this.stopAnimation(), 8000)
  }

  animate() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
    }

    const animateFrame = () => {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

      // Update and draw particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const particle = this.particles[i]

        // Update position
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vy += particle.gravity
        particle.rotation += particle.rotationSpeed
        particle.life -= particle.decay

        // Add trail for fireworks
        if (particle.trail) {
          particle.trail.push({ x: particle.x, y: particle.y, life: 0.5 })
          if (particle.trail.length > 10) {
            particle.trail.shift()
          }
        }

        // Remove dead particles
        if (particle.life <= 0) {
          this.particles.splice(i, 1)
          continue
        }

        // Draw particle
        this.ctx.save()
        this.ctx.globalAlpha = particle.life
        this.ctx.translate(particle.x, particle.y)
        this.ctx.rotate((particle.rotation * Math.PI) / 180)

        // Draw trail
        if (particle.trail) {
          particle.trail.forEach((point, index) => {
            this.ctx.globalAlpha = point.life * (index / particle.trail.length)
            this.ctx.fillStyle = particle.color
            this.ctx.beginPath()
            this.ctx.arc(point.x - particle.x, point.y - particle.y, 2, 0, Math.PI * 2)
            this.ctx.fill()
          })
          this.ctx.globalAlpha = particle.life
        }

        // Draw particle based on shape
        this.ctx.fillStyle = particle.color
        this.ctx.strokeStyle = "#fff"
        this.ctx.lineWidth = 1

        if (particle.shape === "star") {
          this.drawStar(particle.size)
        } else if (particle.shape === "square") {
          this.ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size)
        } else {
          this.ctx.beginPath()
          this.ctx.arc(0, 0, particle.size / 2, 0, Math.PI * 2)
          this.ctx.fill()
        }

        this.ctx.restore()
      }

      // Continue animation if particles exist
      if (this.particles.length > 0) {
        this.animationId = requestAnimationFrame(animateFrame)
      }
    }

    animateFrame()
  }

  drawStar(size) {
    const spikes = 5
    const outerRadius = size
    const innerRadius = size * 0.5

    this.ctx.beginPath()
    for (let i = 0; i < spikes * 2; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius
      const angle = (i / (spikes * 2)) * Math.PI * 2
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius

      if (i === 0) {
        this.ctx.moveTo(x, y)
      } else {
        this.ctx.lineTo(x, y)
      }
    }
    this.ctx.closePath()
    this.ctx.fill()
    this.ctx.stroke()
  }

  getRandomColor() {
    const colors = [
      "#FF6B6B",
      "#4ECDC4",
      "#45B7D1",
      "#96CEB4",
      "#FECA57",
      "#FF9FF3",
      "#54A0FF",
      "#5F27CD",
      "#00D2D3",
      "#FF9F43",
      "#10AC84",
      "#EE5A24",
      "#0984E3",
      "#A29BFE",
      "#FD79A8",
    ]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  stopAnimation() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
      this.animationId = null
    }
    this.particles = []
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
  }
}

// Progress bar animation
class ProgressBarAnimation {
  static animateProgress(element, targetWidth, duration = 800) {
    const startWidth = Number.parseFloat(element.style.width) || 0
    const startTime = performance.now()

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Easing function (ease-out cubic)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      const currentWidth = startWidth + (targetWidth - startWidth) * easeOut

      element.style.width = `${currentWidth}%`

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }
}

// Timer animation
class TimerAnimation {
  static animateTimer(element, duration = 15000) {
    const startTime = performance.now()

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const remaining = 1 - progress

      // Update conic gradient
      const degrees = remaining * 360
      element.style.background = `conic-gradient(var(--warning-500) ${degrees}deg, transparent ${degrees}deg)`

      // Change color based on remaining time
      if (remaining <= 0.33) {
        element.style.background = `conic-gradient(var(--error-500) ${degrees}deg, transparent ${degrees}deg)`
      } else if (remaining <= 0.66) {
        element.style.background = `conic-gradient(var(--warning-500) ${degrees}deg, transparent ${degrees}deg)`
      }

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        element.style.background = "conic-gradient(var(--error-500) 360deg, transparent 360deg)"
      }
    }

    requestAnimationFrame(animate)
  }

  static resetTimer(element) {
    element.style.background = "conic-gradient(var(--warning-500) 360deg, transparent 360deg)"
  }
}

// Smooth transitions and effects
class TransitionAnimations {
  static fadeIn(element, duration = 500) {
    element.style.opacity = "0"
    element.style.transform = "translateY(20px)"
    element.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`

    // Force reflow
    element.offsetHeight

    element.style.opacity = "1"
    element.style.transform = "translateY(0)"
  }

  static fadeOut(element, duration = 300) {
    element.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`
    element.style.opacity = "0"
    element.style.transform = "translateY(-20px)"

    return new Promise((resolve) => {
      setTimeout(resolve, duration)
    })
  }

  static slideIn(element, direction = "left", duration = 400) {
    const transforms = {
      left: "translateX(-100%)",
      right: "translateX(100%)",
      up: "translateY(-100%)",
      down: "translateY(100%)",
    }

    element.style.transform = transforms[direction]
    element.style.transition = `transform ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`

    // Force reflow
    element.offsetHeight

    element.style.transform = "translate(0, 0)"
  }

  static pulse(element, scale = 1.1, duration = 300) {
    element.style.transition = `transform ${duration}ms ease`
    element.style.transform = `scale(${scale})`

    setTimeout(() => {
      element.style.transform = "scale(1)"
    }, duration)
  }

  static shake(element, intensity = 8, duration = 600) {
    const keyframes = [
      { transform: "translateX(0)" },
      { transform: `translateX(-${intensity}px)` },
      { transform: `translateX(${intensity}px)` },
      { transform: `translateX(-${intensity}px)` },
      { transform: `translateX(${intensity}px)` },
      { transform: "translateX(0)" },
    ]

    element.animate(keyframes, {
      duration: duration,
      easing: "ease-in-out",
    })
  }

  static bounce(element, height = 10, duration = 600) {
    const keyframes = [
      { transform: "translateY(0)" },
      { transform: `translateY(-${height}px)` },
      { transform: "translateY(0)" },
      { transform: `translateY(-${height / 2}px)` },
      { transform: "translateY(0)" },
    ]

    element.animate(keyframes, {
      duration: duration,
      easing: "ease-out",
    })
  }

  static glow(element, color = "var(--primary-500)", duration = 1000) {
    element.style.transition = `box-shadow ${duration}ms ease`
    element.style.boxShadow = `0 0 20px ${color}`

    setTimeout(() => {
      element.style.boxShadow = ""
    }, duration)
  }
}

// Particle system for background effects
class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas
    this.ctx = canvas.getContext("2d")
    this.particles = []
    this.animationId = null
  }

  createFloatingParticles(count = 50) {
    this.particles = []

    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.1,
        color: "var(--primary-500)",
      })
    }

    this.animateParticles()
  }

  animateParticles() {
    const animate = () => {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)

      this.particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy

        // Wrap around edges
        if (particle.x < 0) particle.x = this.canvas.width
        if (particle.x > this.canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = this.canvas.height
        if (particle.y > this.canvas.height) particle.y = 0

        // Draw particle
        this.ctx.save()
        this.ctx.globalAlpha = particle.opacity
        this.ctx.fillStyle = particle.color
        this.ctx.beginPath()
        this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        this.ctx.fill()
        this.ctx.restore()
      })

      this.animationId = requestAnimationFrame(animate)
    }

    animate()
  }

  stop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
      this.animationId = null
    }
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
  }
}

// Initialize animations when DOM is loaded
let celebrationAnimations
let particleSystem

document.addEventListener("DOMContentLoaded", () => {
  celebrationAnimations = new CelebrationAnimations()

  // Initialize particle system for background (optional)
  const canvas = document.getElementById("celebration-canvas")
  if (canvas) {
    particleSystem = new ParticleSystem(canvas)
  }
})

// Export for global use
window.CelebrationAnimations = CelebrationAnimations
window.ProgressBarAnimation = ProgressBarAnimation
window.TimerAnimation = TimerAnimation
window.TransitionAnimations = TransitionAnimations
window.ParticleSystem = ParticleSystem
window.celebrationAnimations = celebrationAnimations
