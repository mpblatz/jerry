import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useKeyboardControls } from "../hooks/useKeyboardControls";

const SPEED = 5;
const TERRAIN_SIZE = 50;

export function Player() {
    const meshRef = useRef<THREE.Mesh>(null);
    const keys = useKeyboardControls();

    useFrame((_, delta) => {
        if (!meshRef.current) return;

        const direction = new THREE.Vector3();

        if (keys.forward) direction.z -= 1;
        if (keys.backward) direction.z += 1;
        if (keys.left) direction.x -= 1;
        if (keys.right) direction.x += 1;

        if (direction.length() > 0) {
            direction.normalize();
            meshRef.current.position.x += direction.x * SPEED * delta;
            meshRef.current.position.z += direction.z * SPEED * delta;

            // Rotate player to face movement direction
            const angle = Math.atan2(direction.x, direction.z);
            meshRef.current.rotation.y = angle;

            // Keep player within terrain bounds
            const halfSize = TERRAIN_SIZE / 2 - 1;
            meshRef.current.position.x = THREE.MathUtils.clamp(meshRef.current.position.x, -halfSize, halfSize);
            meshRef.current.position.z = THREE.MathUtils.clamp(meshRef.current.position.z, -halfSize, halfSize);
        }
    });

    return (
        <group ref={meshRef} position={[0, 0.75, 0]}>
            {/* Body */}
            <RoundedBox args={[0.8, 1, 0.5]} radius={0.1} position={[0, 0, 0]}>
                <meshStandardMaterial color="#4a90d9" />
            </RoundedBox>
            {/* Head */}
            <mesh position={[0, 0.75, 0]}>
                <sphereGeometry args={[0.3, 16, 16]} />
                <meshStandardMaterial color="#f5d0c5" />
            </mesh>
            {/* Eyes */}
            <mesh position={[0.1, 0.8, 0.25]}>
                <sphereGeometry args={[0.05, 8, 8]} />
                <meshStandardMaterial color="#333" />
            </mesh>
            <mesh position={[-0.1, 0.8, 0.25]}>
                <sphereGeometry args={[0.05, 8, 8]} />
                <meshStandardMaterial color="#333" />
            </mesh>
        </group>
    );
}
