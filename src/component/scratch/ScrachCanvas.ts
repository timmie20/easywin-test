// src/components/scratch/ScratchCanvas.ts

import {
  calculateErasedPercentage,
  isThresholdReached,
  getScaledDimensions,
  drawTexturedSurface,
} from './ScratchUtils'

export interface ScratchCanvasConfig {
  threshold: number
  brushRadius?: number
  maskColor?: string
  patternColor?: string
}

export class ScratchCanvas {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private threshold: number
  private brushRadius: number
  private maskColor: string
  private patternColor: string
  private isDrawing: boolean = false
  private scratched: boolean = false
  private onThresholdReached: () => void

  constructor(
    canvas: HTMLCanvasElement,
    config: ScratchCanvasConfig,
    onThresholdReached: () => void,
  ) {
    this.canvas = canvas
    this.threshold = config.threshold
    this.brushRadius = config.brushRadius || 24
    this.maskColor = config.maskColor || '#b5b5b5'
    this.patternColor = config.patternColor || '#a0a0a0'
    this.onThresholdReached = onThresholdReached

    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) {
      throw new Error('Could not get 2D context from canvas')
    }
    this.ctx = ctx

    this.init()
    this.attachEvents()
  }

  /**
   * Initialize canvas with proper scaling and scratch surface
   */
  private init(): void {
    const rect = this.canvas.getBoundingClientRect()
    const { width, height, scale } = getScaledDimensions(rect.width, rect.height)

    // Set canvas dimensions for HDPI displays
    this.canvas.width = width
    this.canvas.height = height

    // Scale context
    this.ctx.scale(scale, scale)

    // Set CSS size
    this.canvas.style.width = `${rect.width}px`
    this.canvas.style.height = `${rect.height}px`

    // Draw scratch surface
    drawTexturedSurface(this.ctx, rect.width, rect.height, this.maskColor, this.patternColor)
  }

  /**
   * Attach mouse and touch event listeners
   */
  private attachEvents(): void {
    // Mouse events
    this.canvas.addEventListener('mousedown', this.handleMouseDown)
    this.canvas.addEventListener('mousemove', this.handleMouseMove)
    this.canvas.addEventListener('mouseup', this.handleMouseUp)
    this.canvas.addEventListener('mouseleave', this.handleMouseUp)

    // Touch events
    this.canvas.addEventListener('touchstart', this.handleTouchStart)
    this.canvas.addEventListener('touchmove', this.handleTouchMove)
    this.canvas.addEventListener('touchend', this.handleMouseUp)
  }

  /**
   * Remove all event listeners
   */
  private detachEvents(): void {
    this.canvas.removeEventListener('mousedown', this.handleMouseDown)
    this.canvas.removeEventListener('mousemove', this.handleMouseMove)
    this.canvas.removeEventListener('mouseup', this.handleMouseUp)
    this.canvas.removeEventListener('mouseleave', this.handleMouseUp)
    this.canvas.removeEventListener('touchstart', this.handleTouchStart)
    this.canvas.removeEventListener('touchmove', this.handleTouchMove)
    this.canvas.removeEventListener('touchend', this.handleMouseUp)
  }

  /**
   * Handle mouse down event
   */
  private handleMouseDown = (e: MouseEvent): void => {
    this.isDrawing = true
    this.scratch(e.offsetX, e.offsetY)
  }

  /**
   * Handle mouse move event
   */
  private handleMouseMove = (e: MouseEvent): void => {
    if (!this.isDrawing) return
    this.scratch(e.offsetX, e.offsetY)
  }

  /**
   * Handle mouse up event
   */
  private handleMouseUp = (): void => {
    this.isDrawing = false
  }

  /**
   * Handle touch start event
   */
  private handleTouchStart = (e: TouchEvent): void => {
    e.preventDefault()
    this.isDrawing = true
    const touch = e.touches[0]
    const rect = this.canvas.getBoundingClientRect()
    const x = touch.clientX - rect.left
    const y = touch.clientY - rect.top
    this.scratch(x, y)
  }

  /**
   * Handle touch move event
   */
  private handleTouchMove = (e: TouchEvent): void => {
    e.preventDefault()
    if (!this.isDrawing) return
    const touch = e.touches[0]
    const rect = this.canvas.getBoundingClientRect()
    const x = touch.clientX - rect.left
    const y = touch.clientY - rect.top
    this.scratch(x, y)
  }

  /**
   * Scratch at specific coordinates
   */
  private scratch(x: number, y: number): void {
    // Use destination-out to erase
    this.ctx.globalCompositeOperation = 'destination-out'
    this.ctx.beginPath()
    this.ctx.arc(x, y, this.brushRadius, 0, Math.PI * 2)
    this.ctx.fill()

    // Check threshold if not already scratched
    if (!this.scratched) {
      this.checkThreshold()
    }
  }

  /**
   * Check if scratch threshold has been reached
   */
  private checkThreshold(): void {
    const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height)

    const percentage = calculateErasedPercentage(imageData)

    if (isThresholdReached(percentage, this.threshold)) {
      this.scratched = true
      this.onThresholdReached()
    }
  }

  /**
   * Reset the scratch card to initial state
   */
  public reset(): void {
    this.scratched = false
    this.isDrawing = false
    this.init()
  }

  /**
   * Clean up and remove event listeners
   */
  public destroy(): void {
    this.detachEvents()
  }

  /**
   * Get current scratch percentage
   */
  public getScratchPercentage(): number {
    const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height)
    return calculateErasedPercentage(imageData)
  }
}
