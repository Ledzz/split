import "./App.css";
import { Navbar01 } from "./components/ui/shadcn-io/navbar-01";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { PointerEvents } from "@react-three/xr";
import { OrbitHandles } from "@react-three/handle";
import { loadStl } from "@/utils/loadStl.ts";
import { useEffect, useState } from "react";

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
          <Environment
            preset={"apartment"}
            ground={{ height: 35, radius: 100, scale: 200 }}
          />

          <PointerEvents />
          <OrbitHandles />

          {/*<mesh>*/}
          {/*  <cylinderGeometry args={[1, 1, 1]} />*/}
          {/*  <meshStandardMaterial color={"orange"} />*/}
          {/*</mesh>*/}
          {mesh ? <primitive object={mesh} /> : null}
        </Canvas>
      </div>
    </div>
  );
}

export default App;
