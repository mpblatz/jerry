import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sky } from "@react-three/drei";
import { Player } from "./Player";
import { Terrain } from "./Terrain";
import { Environment } from "./Environment";

export function Game() {
    return (
        <div className="w-full h-full">
            <Canvas shadows camera={{ position: [0, 10, 15], fov: 60 }}>
                {/* Lighting */}
                <ambientLight intensity={0.4} />
                <directionalLight position={[10, 20, 10]} intensity={1} castShadow shadow-mapSize={[2048, 2048]} />

                {/* Sky */}
                <Sky sunPosition={[100, 20, 100]} />

                {/* Scene */}
                <Player />
                <Terrain />
                <Environment />

                {/* Camera Controls */}
                <OrbitControls enablePan={false} minDistance={5} maxDistance={30} maxPolarAngle={Math.PI / 2.2} />
            </Canvas>

            {/* HUD Overlay */}
            <div className="absolute bottom-4 left-4 bg-black/50 text-white px-4 py-2 rounded-lg font-mono text-sm">
                <p>WASD or Arrow Keys to move</p>
                <p>Mouse to rotate camera</p>
            </div>
        </div>
    );
}
