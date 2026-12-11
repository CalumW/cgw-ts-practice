export type Shape =
  | { kind: 'circle', radius: number }
  | { kind: 'rectangle', width: number, height: number }
  | { kind: 'triangle', base: number, height: number }

export function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle': {
      const { radius } = shape;

      assertValidDimensions(radius);
      return (Math.PI*(radius**2));
    }
    case 'rectangle': {
      const { width, height } = shape; 

      assertValidDimensions(width, height);
      return width*height;
    }
    case 'triangle': {
      const { base, height } = shape;

      assertValidDimensions(base, height);
      return 0.5*base*height;
    }
  }
}

function assertValidDimensions(...dimensions: number[]): void {
  for (const dimension of dimensions) {
    if (dimension < 0 || !Number.isFinite(dimension)) throw new Error('invalid dimensions');
  }
}