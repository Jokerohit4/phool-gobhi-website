import type { DemoDay } from './journey';
type ScreenRect = { x: number; y: number; width: number; height: number };
export interface StoryFrame {
  ready: boolean;
  scene: number;
  progress: number;
  screen: string;
  demo: DemoDay;
  phoneTransitioning: boolean;
  historyProgress: number;
  mealProgress: number;
  navRects: (ScreenRect & { tab: string })[];
  actionRect: ScreenRect | null;
}
export type Vec3 = [number, number, number];
export type Mat4 = number[] | Float32Array;
/** Drawing helpers the renderer hands to a custom scene (see lib/report-story). */
export interface SceneContext {
  depthPass: boolean;
  clock: number;
  reduced: boolean;
  mobile: boolean;
  dark: boolean;
  surface(rows: number, columns: number, sample: (v: number, u: number) => [Vec3, Vec3]): unknown;
  PI: number;
  stage: Record<string, number | boolean>;
  geo: Record<string, unknown>;
  palette: Record<string, number[]>;
  cylinder: unknown; cap: unknown; sphere: unknown;
  green: number[]; sage: number[]; ink: number[]; cream: number[];
  drawPlatform(stage: Record<string, number | boolean>): void;
  /** `rig` returns an extra transform for each named part of the model (model space), for procedural motion. */
  model(pose: string, pos?: Vec3, rot?: number, alpha?: number, parts?: string, scale?: number, dissolve?: number, rig?: ((part: string) => Mat4 | null) | null): void;
  draw(geometry: unknown, pos: Vec3, scale: Vec3, rot: Vec3, color: number[], tex?: unknown, options?: Record<string, unknown>, parent?: Mat4 | null): void;
  ball(pos: Vec3, scale: Vec3, color: number[], parent?: Mat4 | null, rot?: Vec3, alpha?: number): void;
  texture(image: CanvasImageSource): unknown;
  matrix(pos?: Vec3, scale?: Vec3, rot?: Vec3): Mat4;
  mul(a: Mat4, b: Mat4): Mat4;

}
export interface StoryScene {
  /** Extra character models to load next to Gobhi: { key: 'extra/file.glb' } (relative to /gobhi/). */
  models?: Record<string, string>;
  /** Optional clear colour (rgb 0-1) for the scene, e.g. a per-scene tint. */
  background?(dark: boolean): [number, number, number];
  camera(progress: number, aspect: number): { eye: number[]; target: number[] };
  draw(ctx: SceneContext): void;
}
export interface StoryRenderer {
  invalidate(ms?: number): void;
  renderSceneFrame(time: number): void;
  readonly state: { ready: boolean };
  setProgress(progress: number, still?: boolean): void;
  navigate(progress: number): void;
  act(name: string, value?: string | number): string;
  resetDemo(): void;
  dispose(): void;
}
export function createStoryRenderer(canvas: HTMLCanvasElement, root: HTMLElement, scene?: StoryScene | null): StoryRenderer | null;
