import * as THREE from "three/webgpu";
import * as TSL from "three/tsl";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo } from "react";

function App() {
   const material = useMemo(() => {
      const mat = new THREE.MeshStandardNodeMaterial();
      mat.colorNode = TSL.color("red");
      return mat;
   }, []);

   return (
      <div style={{ width: "100%", height: "100svh" }}>
         <Canvas
            gl={async (props) => {
               const renderer = new THREE.WebGPURenderer(props as any);
               await renderer.init();
               return renderer;
            }}>
            <ambientLight />
            <directionalLight />
            <mesh material={material}>
               <boxGeometry />
            </mesh>
            <OrbitControls />
         </Canvas>
      </div>
   );
}

export default App;
