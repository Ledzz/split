import './App.css'
import {Navbar01} from "./components/ui/shadcn-io/navbar-01";
import {Canvas} from "@react-three/fiber";
import {Environment} from "@react-three/drei";
import { PointerEvents } from '@react-three/xr';
import {OrbitHandles} from "@react-three/handle";

function App() {
    return (
        <div className={"min-h-screen flex flex-col"}>
            <Navbar01/>
            <div className={"grow-1 flex flex-col relative basis-0 shring-0"}>
                <Canvas className={"canvas"}>
                    <Environment preset={'apartment'} ground={{ height: 35, radius: 100, scale: 200 }} />

                    <PointerEvents />
                    <OrbitHandles />

                    <mesh>
                        <boxGeometry args={[1, 1, 1]}/>
                        <meshStandardMaterial color={"orange"}/>
                    </mesh>
                </Canvas>
            </div>
        </div>
    )
}

export default App
