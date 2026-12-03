// Times each link click: when the route's loader runs, and when the first frame after the click starts.
let clickAt = 0
let frameAt: number | undefined
let loaderAt: number | undefined

addEventListener(
  'click',
  () => {
    clickAt = performance.now()
    frameAt = undefined
    loaderAt = undefined
    requestAnimationFrame(() => (frameAt = performance.now()))
  },
  { capture: true },
)

export function loaderRan() {
  loaderAt = performance.now()
}

export function report(path: string) {
  if (!clickAt || loaderAt === undefined) return
  const ms = (t: number) => `${(t - clickAt).toFixed(1)} ms`
  document.getElementById('timing')!.textContent =
    frameAt === undefined
      ? `${path}: loader ran ${ms(loaderAt)} after the click, before the next frame`
      : `${path}: loader ran ${ms(loaderAt)} after the click, AFTER the next frame (${ms(frameAt)})`
  console.log(document.getElementById('timing')!.textContent)
}
