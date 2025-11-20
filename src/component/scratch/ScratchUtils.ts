// src/components/scratch/ScratchUtils.ts

/**
 * Calculate the percentage of erased pixels in the canvas
 * @param imageData - Canvas image data
 * @returns Percentage of transparent pixels (0-1)
 */
export function calculateErasedPercentage(imageData: ImageData): number {
  let transparentPixels = 0
  const data = imageData.data

  // Check alpha channel (every 4th value starting from index 3)
  for (let i = 3; i < data.length; i += 4) {
    // Consider pixel as erased if alpha < 128 (50% transparency)
    if (data[i] < 128) {
      transparentPixels++
    }
  }

  const totalPixels = data.length / 4
  return transparentPixels / totalPixels
}

/**
 * Check if the erased percentage has reached the threshold
 * @param percentage - Current erased percentage
 * @param threshold - Target threshold (0-1)
 * @returns Whether threshold has been reached
 */
export function isThresholdReached(percentage: number, threshold: number): boolean {
  return percentage >= threshold
}

/**
 * Get canvas device pixel ratio adjusted dimensions
 * @param width - CSS width
 * @param height - CSS height
 * @returns Adjusted dimensions for HDPI displays
 */
export function getScaledDimensions(
  width: number,
  height: number,
): { width: number; height: number; scale: number } {
  const dpr = window.devicePixelRatio || 1

  return {
    width: width * dpr,
    height: height * dpr,
    scale: dpr,
  }
}

/**
 * Create a textured scratch surface pattern
 * @param ctx - Canvas context
 * @param width - Canvas width
 * @param height - Canvas height
 * @param baseColor - Base color
 * @param patternColor - Pattern color
 */
export function drawTexturedSurface(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  baseColor: string = '#b5b5b5',
  patternColor: string = '#a0a0a0',
): void {
  // Fill base color
  ctx.fillStyle = baseColor
  ctx.fillRect(0, 0, width, height)

  // Add noise texture
  ctx.fillStyle = patternColor
  for (let i = 0; i < width; i += 4) {
    for (let j = 0; j < height; j += 4) {
      if (Math.random() > 0.5) {
        ctx.fillRect(i, j, 2, 2)
      }
    }
  }
}
