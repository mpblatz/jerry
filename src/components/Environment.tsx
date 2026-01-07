import { useMemo } from "react";
import { Cone, Cylinder } from "@react-three/drei";

const TERRAIN_SIZE = 50;
const TREE_COUNT = 40;
const ROCK_COUNT = 25;

function Tree({ position }: { position: [number, number, number] }) {
    return (
        <group position={position}>
            {/* Trunk */}
            <Cylinder args={[0.15, 0.2, 1, 8]} position={[0, 0.5, 0]}>
                <meshStandardMaterial color="#8b5a2b" />
            </Cylinder>
            {/* Foliage layers */}
            <Cone args={[1, 1.5, 8]} position={[0, 1.75, 0]}>
                <meshStandardMaterial color="#2d5a27" flatShading />
            </Cone>
            <Cone args={[0.8, 1.2, 8]} position={[0, 2.5, 0]}>
                <meshStandardMaterial color="#3d7a37" flatShading />
            </Cone>
            <Cone args={[0.5, 1, 8]} position={[0, 3.1, 0]}>
                <meshStandardMaterial color="#4d9a47" flatShading />
            </Cone>
        </group>
    );
}

function Rock({ position, scale }: { position: [number, number, number]; scale: number }) {
    return (
        <mesh position={position} scale={scale}>
            <dodecahedronGeometry args={[0.5, 0]} />
            <meshStandardMaterial color="#7a7a7a" flatShading />
        </mesh>
    );
}

// Simple seeded random for consistent placement
function seededRandom(seed: number) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

export function Environment() {
    const trees = useMemo(() => {
        const items: { position: [number, number, number]; key: number }[] = [];
        const halfSize = TERRAIN_SIZE / 2 - 3;

        for (let i = 0; i < TREE_COUNT; i++) {
            const x = (seededRandom(i * 100) - 0.5) * halfSize * 2;
            const z = (seededRandom(i * 100 + 50) - 0.5) * halfSize * 2;

            // Skip trees too close to center (player spawn)
            if (Math.abs(x) < 3 && Math.abs(z) < 3) continue;

            // Calculate terrain height at this position
            const y =
                Math.sin(x * 0.1) * Math.cos(z * 0.1) * 1.5 +
                Math.sin(x * 0.05 + 1) * Math.cos(z * 0.08) * 2 +
                Math.sin(x * 0.2) * Math.sin(z * 0.15) * 0.5;

            items.push({ position: [x, y, z], key: i });
        }
        return items;
    }, []);

    const rocks = useMemo(() => {
        const items: { position: [number, number, number]; scale: number; key: number }[] = [];
        const halfSize = TERRAIN_SIZE / 2 - 2;

        for (let i = 0; i < ROCK_COUNT; i++) {
            const x = (seededRandom(i * 200 + 1000) - 0.5) * halfSize * 2;
            const z = (seededRandom(i * 200 + 1050) - 0.5) * halfSize * 2;

            // Skip rocks too close to center
            if (Math.abs(x) < 2 && Math.abs(z) < 2) continue;

            const y =
                Math.sin(x * 0.1) * Math.cos(z * 0.1) * 1.5 +
                Math.sin(x * 0.05 + 1) * Math.cos(z * 0.08) * 2 +
                Math.sin(x * 0.2) * Math.sin(z * 0.15) * 0.5;

            const scale = 0.5 + seededRandom(i * 300) * 1;

            items.push({ position: [x, y + 0.2, z], scale, key: i });
        }
        return items;
    }, []);

    return (
        <group>
            {trees.map((tree) => (
                <Tree key={tree.key} position={tree.position} />
            ))}
            {rocks.map((rock) => (
                <Rock key={rock.key} position={rock.position} scale={rock.scale} />
            ))}
        </group>
    );
}
