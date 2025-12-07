import "./App.css";
import { Navbar01 } from "./components/ui/shadcn-io/navbar-01";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  PerspectiveCamera,
} from "@react-three/drei";
import { PointerEvents } from "@react-three/xr";
import { loadStl } from "@/utils/loadStl.ts";
import { useEffect, useState } from "react";
import { OrbitHandles } from "@react-three/handle";

function App() {
  const [mesh, setMesh] = useState();
  useEffect(() => {
    loadStl().then(setMesh);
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
          <axesHelper rotation-x={-Math.PI / 2} castShadow={false} />
        </Canvas>
      </div>
    </div>
  );
}

export default App;
