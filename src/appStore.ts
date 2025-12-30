import { create } from "zustand/react";
import { type BufferGeometry, Mesh } from "three";
import type { Manifold } from "manifold-3d";
import { SlicingPlane } from "@/SlicingPlane.ts";

export const useAppStore = create(() => ({
  geometry: null as BufferGeometry | null,
  manifold: null as Manifold | null,
  threeMesh: null as Mesh | null,
  slicingPlanes: [] as SlicingPlane[],
}));