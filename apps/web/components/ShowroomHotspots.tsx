"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Float, Text } from "@react-three/drei";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";

function ProductNode({ product }: { product: any }) {
  const router = useRouter();

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh
        position={product.showroomPosition}
        onClick={() => {
          posthog.capture("showroom_product_clicked", {
            productId: product.id,
            slug: product.slug,
            title: product.title
          });
          router.push(`/product/${product.slug}`);
        }}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#60a5fa" />
      </mesh>

      <Text
        position={[
          product.showroomPosition[0],
          product.showroomPosition[1] + 1,
          product.showroomPosition[2]
        ]}
        fontSize={0.25}
        color="black"
      >
        {product.title}
      </Text>
    </Float>
  );
}

export default function ShowroomHotspots({ products }: { products: any[] }) {
  return (
    <div className="h-[80vh] w-full rounded-2xl overflow-hidden border">
      <Canvas camera={{ position: [0, 4, 10], fov: 60 }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <Environment preset="city" />

        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial color="#f3f4f6" />
        </mesh>

        {products.map((product) => (
          <ProductNode key={product.id} product={product} />
        ))}

        <OrbitControls />
      </Canvas>
    </div>
  );
}
