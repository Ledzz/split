import { STLLoader } from "three/examples/jsm/loaders/STLLoader";
import { threeMeshToManifold } from "@/utils/meshToManifold.ts";

export async function loadStl() {
  const loader = new STLLoader();
  const geometry = await loader.loadAsync("./cube.stl");
  console.log(threeMeshToManifold(geometry));
  console.log(geometry);
}
