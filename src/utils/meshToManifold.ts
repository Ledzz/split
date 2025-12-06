import type { Manifold } from "manifold-3d";
import { manifold } from "./manifold";
import { BufferAttribute, BufferGeometry } from "three";

export function threeMeshToManifold(g: BufferGeometry): Manifold {
  const geom = toNonIndexedGeometry(g);

  const posAttr = geom.getAttribute("position") as BufferAttribute;
  if (!posAttr) {
    throw new Error("Geometry has no position attribute");
  }

  const numVert = posAttr.count;
  const numTri = numVert / 3; // non-indexed, 3 verts per triangle

  // positions are already a Float32Array
  const vertProperties = new Float32Array(posAttr.array);

  // triVerts: [0,1,2, 3,4,5, ...]
  const triVerts = new Int32Array(numTri * 3);
  for (let i = 0; i < numTri * 3; i++) {
    triVerts[i] = i;
  }

  const meshData = {
    numProp: 3,
    numVert,
    numTri,
    vertProperties,
    triVerts,
  };
  console.log(meshData);
  try {
    return new manifold.Manifold(new manifold.Mesh(meshData));
  } catch (e) {
    console.error("Failed to create Manifold from mesh data", e);
  }
}

function toNonIndexedGeometry(geom: BufferGeometry) {
  geom = geom.clone();

  // Ensure triangles, non-indexed
  if (geom.index) {
    geom = geom.toNonIndexed();
  }
  return geom;
}