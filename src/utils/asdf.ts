import type { SimplePolygon } from "manifold-3d";
import {
  BufferGeometry,
  type ColorRepresentation,
  Group,
  Line,
  LineBasicMaterial,
  Vector3,
} from "three";

export function contourToLines(
  contours: SimplePolygon[],
  height: number,
  color: ColorRepresentation = 0xff0000,
  linewidth: number = 3,
): Group {
  const group = new Group();

  const material = new LineBasicMaterial({
    color: color,
    linewidth: linewidth,
  });

  // Process each contour
  contours.forEach((contour) => {
    const points = [
      ...contour.map((point) => new Vector3(point[0], point[1], height)),
      new Vector3(contour[0][0], contour[0][1], height),
    ];
    const geometry = new BufferGeometry().setFromPoints(points);

    const line = new Line(geometry, material);

    group.add(line);
  });

  return group;
}
