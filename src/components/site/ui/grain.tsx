/** Fine grey film grain: a tiled noise texture, generated once by the browser from this SVG. */
const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='2 0 0 0 -0.5 2 0 0 0 -0.5 2 0 0 0 -0.5 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/**
 * A faint grain over the whole page. Large dark gradients show stepped bands ("lines") on 8-bit
 * screens; the grain dithers them into a smooth fade. It is one fixed, static layer with no blend
 * mode, so scrolling only composites it and never repaints it.
 */
export function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] opacity-[0.035]"
      style={{ backgroundImage: NOISE, backgroundSize: '200px 200px' }}
    />
  );
}
