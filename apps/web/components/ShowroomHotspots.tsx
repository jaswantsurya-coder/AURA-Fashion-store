"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Float, Text, useGLTF, ContactShadows } from "@react-three/drei";
import { useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import posthog from "posthog-js";

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1.5} />;
}

function ProductNode({ product }: { product: any }) {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);
  const modelUrl = product.models3d?.[0]?.modelUrl;

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <group
        position={product.showroomPosition}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => {
          posthog.capture("showroom_product_clicked", {
            productId: product.id,
            slug: product.slug,
            title: product.title
          });
          router.push(`/product/${product.slug}`);
        }}
      >
        <Suspense fallback={<mesh><boxGeometry args={[0.5, 0.5, 0.5]} /><meshStandardMaterial color="#E5E7EB" wireframe /></mesh>}>
          {modelUrl ? (
            <Model url={modelUrl} />
          ) : (
            <mesh>
              <boxGeometry args={[0.8, 0.8, 0.8]} />
              <meshStandardMaterial color={hovered ? "#0A4A38" : "#E5E7EB"} />
            </mesh>
          )}
        </Suspense>

        <Text
          position={[0, 1.5, 0]}
          fontSize={0.18}
          color={hovered ? "#0A4A38" : "#6B7280"}
          font="https://fonts.gstatic.com/s/playfairdisplay/v30/nuFvD-vYSZviVYUb_33mhc6RY9w.woff"
          anchorX="center"
          anchorY="middle"
        >
          {product.title.toUpperCase()}
        </Text>
      </group>
    </Float>
  );
}

export default function ShowroomHotspots({ products }: { products: any[] }) {
  return (
    <div className="h-[80vh] w-full bg-tactile-cream overflow-hidden">
      <Canvas camera={{ position: [0, 5, 12], fov: 45 }} shadows shadow={true as any}>
        <color attach="background" args={["#F8F8F5"]} />
        <fog attach="fog" args={["#F8F8F5", 10, 25]} />
        
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          <Environment preset="studio" />

          {/* Gallery Floor */}
          <group position={[0, -0.5, 0]}>
             <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <planeGeometry args={[50, 50]} />
                <meshStandardMaterial color="#F3F4F1" roughness={0.8} metalness={0.1} />
             </mesh>
             <ContactShadows opacity={0.4} scale={20} blur={2.4} far={4.5} />
          </group>

          {products.map((product) => (
            <ProductNode key={product.id} product={product} />
          ))}

          <OrbitControls 
            enablePan={false} 
            minPolarAngle={Math.PI / 4} 
            maxPolarAngle={Math.PI / 2.1} 
            makeDefault 
          />
        </Suspense>
      </Canvas>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-tactile-subtext">
        Drag to navigate &nbsp; • &nbsp; Click artifact to view
      </div>
    </div>
  );
}
