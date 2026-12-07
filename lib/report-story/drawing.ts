import type { SceneContext, Vec3 } from '../gobhi-story/renderer';

export type Paint = (context: CanvasRenderingContext2D, width: number, height: number) => void;

export function createSceneCards() {
  const textures = new Map<string, unknown>();

  function cardTexture(c: SceneContext, key: string, width: number, height: number, paint: Paint) {
    if (!textures.has(key)) {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      paint(canvas.getContext('2d')!, width, height);
      textures.set(key, c.texture(canvas));
    }
    return textures.get(key);
  }

  function card(c: SceneContext, key: string, width: number, height: number, paint: Paint, position: Vec3, scale: Vec3, rotation: Vec3, base = [.91, .92, .86]) {
    const texture = cardTexture(c, key, width, height, paint);
    const parent = c.matrix(position, scale, rotation);
    c.draw(c.geo.card, [0, 0, 0], [1, 1, 1], [0, 0, 0], base, null, {}, parent);
    c.draw(c.geo.cardFront, [0, 0, .035], [1, 1, 1], [0, 0, 0], [1, 1, 1], texture, {}, parent);
  }

  return { card, cardTexture };
}
