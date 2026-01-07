import { useMemo } from "react";
import * as THREE from "three";

const TERRAIN_SIZE = 50;
const SEGMENTS = 64;

export function Terrain() {
    const geometry = useMemo(() => {
        const geo = new THREE.PlaneGeometry(TERRAIN_SIZE, TERRAIN_SIZE, SEGMENTS, SEGMENTS);
        const positions = geo.attributes.position;

        // Create rolling hills using simplex-like noise
        for (let i = 0; i < positions.count; i++) {
            const x = positions.getX(i);
            const y = positions.getY(i);

            // Combine multiple frequencies for natural-looking terrain
            const height =
                Math.sin(x * 0.1) * Math.cos(y * 0.1) * 1.5 +
                Math.sin(x * 0.05 + 1) * Math.cos(y * 0.08) * 2 +
                Math.sin(x * 0.2) * Math.sin(y * 0.15) * 0.5;

            positions.setZ(i, height);
        }

        geo.computeVertexNormals();
        return geo;
    }, []);

    return (
        <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <meshStandardMaterial color="#4a7c4e" flatShading side={THREE.DoubleSide} />
        </mesh>
    );
}
