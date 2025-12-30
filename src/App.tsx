import "./App.css";
import { Navbar01 } from "./components/ui/shadcn-io/navbar-01";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  PerspectiveCamera,
} from "@react-three/drei";
import { PointerEvents } from "@react-three/xr";
import { OrbitHandles } from "@react-three/handle";
import { useAppStore } from "@/appStore.ts";
import { useEffect } from "react";
import { loadStl } from "@/utils/loadStl.ts";

function App() {
  const mesh = useAppStore((s) => s.threeMesh);

  const slicingPlanes = useAppStore((s) => s.slicingPlanes);

  useEffect(() => {
    loadStl();
  }, []);
  return (
    <div className={"min-h-screen flex flex-col"}>
      <Navbar01 />
      <div className={"grow-1 flex flex-col relative basis-0 shring-0"}>
        <Canvas className={"canvas"}>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <PointerEvents />
          <OrbitHandles />
          <Environment preset="city" />
          <ContactShadows />
          {mesh ? (
            <primitive object={mesh} scale={0.01} rotation-x={-Math.PI / 2} />
          ) : null}
          {slicingPlanes.map((p) => (
            <primitive key={p.id} object={p.planeHelper} />
          ))}
          {slicingPlanes.map((p) => (
            <primitive
              key={p.id}
              scale={0.01}
              object={p.crossSectionHelper}
              rotation-z={Math.PI / 2}
              rotation-y={-Math.PI / 2}
            />
          ))}
          <axesHelper rotation-x={-Math.PI / 2} castShadow={false} />
        </Canvas>
      </div>
    </div>
  );
}

export default App;
