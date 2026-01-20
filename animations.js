// Celebration and animation effects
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

  // Confetti celebration for correct answers
  triggerConfetti() {
    this.particles = []

    // Create confetti particles
    for (let i = 0; i < 100; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: -10,
        vx: (Math.random() - 0.5) * 8,
        vy: Math.random() * 3 + 2,
        color: this.getRandomColor(),
        size: Math.random() * 8 + 4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        gravity: 0.1,
        life: 1.0,
        decay: Math.random() * 0.02 + 0.01,
      })
    }

    this.animate()

    // Auto-stop after 3 seconds
    setTimeout(() => this.stopAnimation(), 3000)
  }

  // Star burst animation for perfect scores
  triggerStarBurst() {
    this.particles = []

    const centerX = this.canvas.width / 2
    const centerY = this.canvas.height / 2

    // Create star particles
    for (let i = 0; i < 50; i++) {
      const angle = (i / 50) * Math.PI * 2
      const speed = Math.random() * 8 + 4

      this.particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: "#fbbf24",
        size: Math.random() * 6 + 3,
        rotation: 0,
        rotationSpeed: 5,
        gravity: 0.05,
        life: 1.0,
        decay: 0.015,
        type: "star",
      })
    }

    this.animate()
    setTimeout(() => this.stopAnimation(), 4000)
  }

  // Fireworks animation for quiz completion
  triggerFireworks() {
    this.particles = []

    // Create multiple firework bursts
    for (let burst = 0; burst < 5; burst++) {
      setTimeout(() => {
        const x = Math.random() * this.canvas.width
        const y = Math.random() * this.canvas.height * 0.5 + 100

        for (let i = 0; i < 30; i++) {
          const angle = (i / 30) * Math.PI * 2
          const speed = Math.random() * 6 + 2

          this.particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: this.getRandomColor(),
            size: Math.random() * 4 + 2,
            rotation: 0,
            rotationSpeed: 0,
            gravity: 0.1,
            life: 1.0,
            decay: 0.02,
            type: "firework",
          })
        }
      }, burst * 500)
    }

    this.animate()
    setTimeout(() => this.stopAnimation(), 6000)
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

        if (particle.type === "star") {
          this.drawStar(particle)
        } else {
          this.drawConfetti(particle)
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

  drawConfetti(particle) {
    this.ctx.fillStyle = particle.color
    this.ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size)
  }

  drawStar(particle) {
    const spikes = 5
    const outerRadius = particle.size
    const innerRadius = particle.size * 0.5

    this.ctx.fillStyle = particle.color
    this.ctx.strokeStyle = "#fff"
    this.ctx.lineWidth = 1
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
      "#ff6b6b",
      "#4ecdc4",
      "#45b7d1",
      "#96ceb4",
      "#feca57",
      "#ff9ff3",
      "#54a0ff",
      "#5f27cd",
      "#00d2d3",
      "#ff9f43",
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
  static animateProgress(element, targetWidth, duration = 500) {
    const startWidth = Number.parseFloat(element.style.width) || 0
    const startTime = performance.now()

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Easing function (ease-out)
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
      element.style.background = `conic-gradient(var(--warning-color) ${degrees}deg, transparent ${degrees}deg)`

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        // Timer finished
        element.style.background = "conic-gradient(var(--error-color) 360deg, transparent 360deg)"
      }
    }

    requestAnimationFrame(animate)
  }

  static resetTimer(element) {
    element.style.background = "conic-gradient(var(--warning-color) 360deg, transparent 360deg)"
  }
}

// Smooth transitions
class TransitionAnimations {
  static fadeIn(element, duration = 300) {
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

  static slideIn(element, direction = "left", duration = 300) {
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

  static pulse(element, scale = 1.05, duration = 200) {
    element.style.transition = `transform ${duration}ms ease`
    element.style.transform = `scale(${scale})`

    setTimeout(() => {
      element.style.transform = "scale(1)"
    }, duration)
  }

  static shake(element, intensity = 5, duration = 600) {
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
}

// Initialize animations when DOM is loaded
let celebrationAnimations

document.addEventListener("DOMContentLoaded", () => {
  celebrationAnimations = new CelebrationAnimations()
})

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    CelebrationAnimations,
    ProgressBarAnimation,
    TimerAnimation,
    TransitionAnimations,
  }
}
