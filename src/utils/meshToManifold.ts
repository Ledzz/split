import type { Manifold } from "manifold-3d";
import { manifold } from "./manifold";
import { BufferAttribute, BufferGeometry } from "three";

function prepareGeometryForManifold(g: BufferGeometry, tolerance = 1e-4) {
  // Clone so we don't mutate original
  let geom = g.clone();

  // Ensure we have a sane triangle structure
  if (!geom.getAttribute("position")) {
    throw new Error("Geometry has no 'position' attribute");
  }

  // geom = mergeVertices(geom, tolerance);

  return geom;
}
export function threeMeshToManifold(g: BufferGeometry): Manifold {
  const geom = prepareGeometryForManifold(g);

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
    const mesh = new manifold.Mesh(meshData);
    mesh.merge();
    console.log(mesh);
    return new manifold.Manifold(mesh);
  } catch (e) {
    console.error("Failed to create Manifold from mesh data", e);
  }
}
