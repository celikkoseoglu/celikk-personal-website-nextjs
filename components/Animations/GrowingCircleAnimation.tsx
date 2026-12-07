import { useEffect, useRef } from "react";
import styles from "../../stylesheets/components/Animations/GrowingCircleAnimation.module.sass";
import { debounce, throttle } from "../../utils/Limitors";
import useDarkMode from "use-dark-mode";
import { isDarkModeToggleEvent } from "../../utils/DarkModeToggleEvent";
import type { DarkModeToggleDetail } from "../../utils/DarkModeToggleEvent";

const { size } = styles;

const COLORS = {
  white: "#FFF",
  midnightBlack: "#111"
} as const;

const RADIUS_GROWTH_PER_MS = 0.025;
const GROWTH_FUNCTION_EXPONENTIAL = 2.9;
// We don't need such a high resolution for this type of animation. Plus a lower resolution makes
// the edges of the circle look blurred, which looks nicer. Improves performance a lot on slow GPUs
const PIXEL_SCALING_FACTOR = 0.5;

type CircleCenter = {
  [Key in keyof DarkModeToggleDetail]: DarkModeToggleDetail[Key] | null;
};

type MachineStep = () => MachineStepResult;
type MachineStepResult = MachineStep | null | Promise<MachineStep>;

// circle animation state machine
class CircleAnimation {
  private readonly center: CircleCenter;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly isDark: boolean;
  private readonly height: number;
  private readonly width: number;
  private readonly maxRadiusMultiplier: number;
  private radiusMultiplier: number;
  private timeAtPreviousDraw: number;

  constructor(
    ctx: CanvasRenderingContext2D,
    isDark: boolean,
    center: CircleCenter
  ) {
    this.ctx = ctx;
    this.isDark = isDark;
    this.center = center;
    // window.screen.height and width are not reliable on iPad Safari. Use window.inner instead.
    this.height = Math.max(window.screen.height, window.innerHeight);
    this.width = Math.max(window.screen.width, window.innerWidth);
    this.maxRadiusMultiplier =
      Math.max(this.width, this.height) ** (1.0 / GROWTH_FUNCTION_EXPONENTIAL);
    this.timeAtPreviousDraw = Date.now();

    const hasCenter = center.x != null && center.y != null;
    if (!hasCenter) {
      this.radiusMultiplier = isDark ? 0 : this.maxRadiusMultiplier;
    } else {
      // animate from the edge of the previous theme towards the clicked point
      this.radiusMultiplier = isDark ? this.maxRadiusMultiplier : 0;
    }

    // set page body background color before starting the animation. iOS 14 safari bottom bar does
    // not play nicely when scrolling down. When the bottom bar disappears as you scroll down, it
    // first fills the view with the body color, and then the canvas colour. Also, Twitter app's
    // webview does not readjust window.innerHeight after the bottom bar disappears, leaving the
    // bottom part of the website dark. Consider removing this if/when Safari fixes itself.
    document.body.style.backgroundColor = isDark
      ? COLORS.midnightBlack
      : COLORS.white;

    this.resizeCanvas();
  }

  start: MachineStep = () =>
    this.isDark ? this.shrinkCircle : this.growCircle;

  private resizeCanvas(): void {
    // adjust canvas pixel ratio (resolution)
    const { width, height } = this.ctx.canvas.getBoundingClientRect();
    if (this.ctx.canvas.width !== width || this.ctx.canvas.height !== height) {
      const { devicePixelRatio: originalRatio = 1 } = window;
      const lowerResolutionRatio = originalRatio * PIXEL_SCALING_FACTOR;
      this.ctx.canvas.width = width * lowerResolutionRatio;
      this.ctx.canvas.height = height * lowerResolutionRatio;
      this.ctx.scale(lowerResolutionRatio, lowerResolutionRatio);
    }
  }

  private growCircle: MachineStep = () => {
    this.radiusMultiplier +=
      RADIUS_GROWTH_PER_MS * Math.max(1, Date.now() - this.timeAtPreviousDraw);
    return this.verifyCircleBounds;
  };

  private shrinkCircle: MachineStep = () => {
    this.radiusMultiplier -=
      RADIUS_GROWTH_PER_MS * Math.max(1, Date.now() - this.timeAtPreviousDraw);
    return this.verifyCircleBounds;
  };

  private verifyCircleBounds = (): MachineStep | null => {
    if (
      (this.radiusMultiplier <= 0 && this.isDark) ||
      (this.radiusMultiplier >= this.maxRadiusMultiplier && !this.isDark)
    ) {
      // just fill the canvas - at the limit. no more drawing is necessary.
      this.ctx.fillStyle = this.isDark ? COLORS.midnightBlack : COLORS.white;
      this.ctx.fillRect(0, 0, this.width, this.height);
      // reset radius multiplier values in case we overshoot (can get negative value when shrinking)
      this.radiusMultiplier = this.isDark ? 0 : this.maxRadiusMultiplier;
      return null; // no next step - end of state machine
    }

    // clear canvas before drawing the next circle
    this.ctx.clearRect(0, 0, this.width, this.height);
    return this.drawCircle;
  };

  private drawCircle: MachineStep = () => {
    const { x, y } = this.center;
    if (x == null || y == null) {
      // invariant: verifyCircleBounds ends the animation before drawing without a center
      return null;
    }

    this.ctx.fillStyle = COLORS.white;
    this.ctx.beginPath();
    this.ctx.arc(
      x,
      y,
      this.radiusMultiplier ** GROWTH_FUNCTION_EXPONENTIAL,
      0,
      2 * Math.PI
    );
    this.ctx.fill();

    // Note the time when we start drawing. This will be used to determine how much time has passed
    // since last draw. Circle growth is based on time delta, not CPU performance
    this.timeAtPreviousDraw = Date.now();

    return new Promise((resolve) => {
      window.requestAnimationFrame(() => resolve(this.start));
    });
  };
}

const GrowingCircleAnimation = () => {
  const darkMode = useDarkMode();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Kept across effect re-runs so a theme toggle animates from the click position.
  const centerRef = useRef<CircleCenter>({ x: null, y: null });

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) {
      return undefined;
    }

    const center = centerRef.current;
    let isPowered = true;
    let runToken = 0;
    let step: MachineStep | null = new CircleAnimation(
      ctx,
      darkMode.value,
      center
    ).start;

    const run = async (token: number) => {
      while (isPowered && token === runToken && step !== null) {
        step = await step();
      }
    };

    const restart = (resetCenter: boolean) => {
      if (resetCenter) {
        center.x = null;
        center.y = null;
      }
      runToken += 1;
      step = new CircleAnimation(ctx, darkMode.value, center).start;
      void run(runToken);
    };

    restart(false);

    const handleClick = (event: Event) => {
      if (!isDarkModeToggleEvent(event)) {
        return;
      }
      // fill in the mouse coordinates when we receive a click so we know the center of the circle
      center.x = event.detail.x;
      center.y = event.detail.y;
    };

    const handleResize = () => restart(true);
    const onResize = throttle(debounce(handleResize));

    window.addEventListener("darkModeToggle", handleClick);
    window.addEventListener("resize", onResize, false);
    return () => {
      isPowered = false;
      runToken += 1;
      window.removeEventListener("darkModeToggle", handleClick);
      window.removeEventListener("resize", onResize, false);
    };
  }, [darkMode.value]);

  return <canvas className={size} ref={canvasRef} />;
};

export default GrowingCircleAnimation;
