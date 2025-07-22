import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function App() {
   return (
      <div style={{ width: "100%", height: "100svh" }}>
         <Canvas>
            <ambientLight />
            <directionalLight />
            <mesh>
               <boxGeometry />
               <meshStandardMaterial />
            </mesh>
            <OrbitControls />
         </Canvas>
      </div>
   );
}

export default App;
