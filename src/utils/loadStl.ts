import { STLLoader } from "three/examples/jsm/loaders/STLLoader";
import { threeMeshToManifold } from "@/utils/meshToManifold.ts";
import { toThreeMesh } from "@/utils/toThreeMesh.ts";

export async function loadStl() {
  const loader = new STLLoader();
  const geometry = await loader.loadAsync("./3DBenchy.stl");
  const manifold = threeMeshToManifold(geometry);
  const mesh = toThreeMesh(manifold);
  return mesh;
}
