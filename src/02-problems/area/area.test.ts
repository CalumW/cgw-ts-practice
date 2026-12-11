import { describe, expect, it, expectTypeOf } from 'vitest';
import { area, type Shape } from './area.js';

describe('valid circles', () => {
  it.each<[Shape, number]>([
    [{ kind: 'circle', radius: 3 }, 9 * Math.PI],
    [{ kind: 'circle', radius: 2.5 }, 6.25 * Math.PI],
    [{ kind: 'circle', radius: 0 }, 0],
    [{ kind: 'circle', radius: -0 }, 0],
    [{ kind: 'circle', radius: 0.001 }, 0.000001 * Math.PI],
  ])('area(%o) -> %f', (shape, expected) => {
    expect(area(shape)).toBeCloseTo(expected, 10);
  });
});

describe('invalid circles', () => {
  it.each<[Shape]>([
    [{ kind: 'circle', radius: -1 }],
    [{ kind: 'circle', radius: Infinity }],
    [{ kind: 'circle', radius: NaN }],
    [{ kind: 'circle', radius: -Infinity }],
  ])('area(%o) throws', (shape) => {
    expect(() => area(shape)).toThrow('invalid dimensions');
  });
});

describe('valid rectangles', () => {
  it.each<[Shape, number]>([
    [{ kind: 'rectangle', width: 3, height: 2 }, 6],
    [{ kind: 'rectangle', width: 4.5, height: 7.5 }, 33.75],
    [{ kind: 'rectangle', width: 0, height: 6 }, 0],
    [{ kind: 'rectangle', width: 4, height: 0 }, 0],
    [{ kind: 'rectangle', width: 0.001, height: 6 }, 0.006],
  ])('area(%o) -> %f', (shape, expected) => {
    expect(area(shape)).toBeCloseTo(expected, 10);
  });
});

describe('invalid rectangles', () => {
  it.each<[Shape]>([
    [{ kind: 'rectangle', width: -3, height: 2 }],
    [{ kind: 'rectangle', width: 4.5, height: -7.5 }],
    [{ kind: 'rectangle', width: NaN, height: 6 }],
    [{ kind: 'rectangle', width: 4, height: NaN }],
    [{ kind: 'rectangle', width: Infinity, height: 6 }],
    [{ kind: 'rectangle', width: 4, height: Infinity }],
    [{ kind: 'rectangle', width: -Infinity, height: 6 }],
    [{ kind: 'rectangle', width: 4, height: -Infinity }],
  ])('area(%o) throws', (shape) => {
    expect(() => area(shape)).toThrow('invalid dimensions');
  });
});

describe('valid triangles', () => {
  it.each<[Shape, number]>([
    [{ kind: 'triangle', base: 3, height: 2 }, 3],
    [{ kind: 'triangle', base: 4.5, height: 7.5 }, 16.875],
    [{ kind: 'triangle', base: 0, height: 6 }, 0],
    [{ kind: 'triangle', base: 4, height: 0 }, 0],
    [{ kind: 'triangle', base: 0.001, height: 6 }, 0.003],
  ])('area(%o) -> %f', (shape, expected) => {
    expect(area(shape)).toBeCloseTo(expected, 10);
  });
});

describe('invalid triangles', () => {
  it.each<[Shape]>([
    [{ kind: 'triangle', base: -3, height: 2 }],
    [{ kind: 'triangle', base: 4.5, height: -7.5 }],
    [{ kind: 'triangle', base: NaN, height: 6 }],
    [{ kind: 'triangle', base: 4, height: NaN }],
    [{ kind: 'triangle', base: Infinity, height: 6 }],
    [{ kind: 'triangle', base: 4, height: Infinity }],
    [{ kind: 'triangle', base: -Infinity, height: 6 }],
    [{ kind: 'triangle', base: 4, height: -Infinity }],
  ])('area(%o) throws', (shape) => {
    expect(() => area(shape)).toThrow('invalid dimensions');
  });
});

describe('area types', () => {
  it('takes a Shape and returns a number', () => {
    expectTypeOf(area).parameter(0).toEqualTypeOf<Shape>();
    expectTypeOf(area).returns.toEqualTypeOf<number>();
  });

  it('rejects a shape with an unknown kind', () => {
    // @ts-expect-error 'hexagon' is not a valid Shape kind
    const hexagon: Shape = { kind: 'hexagon', side: 2 };
    expect(hexagon).toBeDefined();
  });

  it('rejects a circle that has a width instead of a radius', () => {
    // @ts-expect-error a circle needs a radius, not a width
    const badCircle: Shape = { kind: 'circle', width: 2 };
    expect(badCircle).toBeDefined();
  });
});