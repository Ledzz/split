import {
  Euler,
  MathUtils,
  Matrix4,
  Plane,
  PlaneHelper,
  Quaternion,
  Vector3,
} from "three";
import type { CrossSection, Manifold } from "manifold-3d";
import { contourToLines } from "@/utils/asdf.ts";

let id = 0;

export class SlicingPlane {
  plane = new Plane(new Vector3(1, 0, 0), 0.1);
  planeHelper = new PlaneHelper(this.plane);
  crossSectionHelper;
  id = id++;
  private manifold: Manifold;
  crossSection: CrossSection;

  constructor(manifold: Manifold) {
    this.manifold = manifold;

    const q = new Quaternion().setFromUnitVectors(
      new Vector3(0, 0, 1),
      this.plane.normal,
    );
    const m = new Matrix4().makeRotationFromQuaternion(q);
    const rotation = new Euler().setFromRotationMatrix(m);

    const rotationArray = [rotation.x, rotation.y, rotation.z].map(
      MathUtils.radToDeg,
    );
    const constant = this.plane.constant * 100;
    this.crossSection = this.manifold.rotate(rotationArray).slice(constant);
    const polygons = this.crossSection.toPolygons();
    this.crossSectionHelper = contourToLines(polygons, constant);
  }
}