import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float } from "@react-three/drei";
import { Suspense, useRef } from "react";

function FloatingOrb() {
    const ref = useRef();

    useFrame(({ mouse }) => {
        if (!ref.current) return;
        ref.current.rotation.y += 0.002;
        ref.current.rotation.x = mouse.y * 0.4;
        ref.current.rotation.y += mouse.x * 0.03;
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <mesh ref={ref}>
                <icosahedronGeometry args={[2, 2]} />
                <meshStandardMaterial
                    color="#7C3AED"
                    metalness={1}
                    roughness={0}
                    emissive="#EC4899"
                    emissiveIntensity={1.2}
                />
            </mesh>
        </Float>
    );
}

export default function Hero3D() {
    return (
        <div className="fixed inset-0 -z-50 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 6] }}>
                <Suspense fallback={null}>
                    <ambientLight intensity={0.6} />
                    <directionalLight position={[5, 5, 5]} intensity={3} />

                    <Stars
                        radius={80}
                        depth={50}
                        count={2500}
                        factor={4}
                        saturation={0}
                        fade
                        speed={1}
                    />

                    <FloatingOrb />
                </Suspense>
            </Canvas>
        </div>
    );
}
