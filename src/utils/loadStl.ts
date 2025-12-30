import { STLLoader } from "three/examples/jsm/loaders/STLLoader";
import { threeMeshToManifold } from "@/utils/meshToManifold.ts";
import { toThreeMesh } from "@/utils/toThreeMesh.ts";
import { useAppStore } from "@/appStore.ts";
import { SlicingPlane } from "@/SlicingPlane.ts";

export async function loadStl() {
  const loader = new STLLoader();
  const geometry = await loader.loadAsync("./3DBenchy.stl");
  const manifold = threeMeshToManifold(geometry);
  const threeMesh = toThreeMesh(manifold);

  useAppStore.setState({
    geometry,
    manifold,
    threeMesh,
    slicingPlanes: [new SlicingPlane(manifold)],
  });
}
