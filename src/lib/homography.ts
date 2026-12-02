export interface Point2D {
  x: number;
  y: number;
}

/** Solves an 8x8 linear system Ax = b via partial-pivoted Gaussian elimination. */
function solveLinearSystem8(A: number[][], b: number[]): number[] {
  const n = 8;
  const M = A.map((row, i) => [...row, b[i]]);

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    let maxVal = Math.abs(M[col][col]);
    for (let r = col + 1; r < n; r++) {
      const val = Math.abs(M[r][col]);
      if (val > maxVal) {
        maxVal = val;
        pivotRow = r;
      }
    }
    if (pivotRow !== col) {
      [M[col], M[pivotRow]] = [M[pivotRow], M[col]];
    }
    const diag = M[col][col];
    if (Math.abs(diag) < 1e-10) {
      return [1, 0, 0, 0, 1, 0, 0, 0];
    }
    for (let c = col; c <= n; c++) {
      M[col][c] /= diag;
    }
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      for (let c = col; c <= n; c++) {
        M[r][c] -= factor * M[col][c];
      }
    }
  }

  return M.map((row) => row[n]);
}

/**
 * Computes a CSS `matrix3d(...)` string (requires `transform-origin: 0 0`) mapping
 * rectangle `(0,0) -> (width,0) -> (width,height) -> (0,height)` onto the 4
 * target screen corners `[topLeft, topRight, bottomRight, bottomLeft]`.
 */
export function computeQuadMatrix3d(
  width: number,
  height: number,
  dst: readonly [Point2D, Point2D, Point2D, Point2D]
): string {
  if (width <= 0 || height <= 0) {
    return 'none';
  }
  const src: readonly [Point2D, Point2D, Point2D, Point2D] = [
    { x: 0, y: 0 },
    { x: width, y: 0 },
    { x: width, y: height },
    { x: 0, y: height },
  ];

  const A: number[][] = [];
  const b: number[] = [];

  for (let i = 0; i < 4; i++) {
    const { x: u, y: v } = src[i];
    const { x, y } = dst[i];
    A.push([u, v, 1, 0, 0, 0, -u * x, -v * x]);
    b.push(x);
    A.push([0, 0, 0, u, v, 1, -u * y, -v * y]);
    b.push(y);
  }

  const [a, c, tx, d, e, ty, g, h] = solveLinearSystem8(A, b);
  const f = (n: number) => n.toFixed(6);

  // Column-major 4x4 CSS matrix3d encoding the planar homography
  return `matrix3d(${f(a)}, ${f(d)}, 0, ${f(g)}, ${f(c)}, ${f(e)}, 0, ${f(h)}, 0, 0, 1, 0, ${f(tx)}, ${f(ty)}, 0, 1)`;
}
