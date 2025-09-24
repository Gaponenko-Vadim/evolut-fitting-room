import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import AvatarModel from "./AvatarModel";
import styles from "./SceneViewer.module.css";

// Fallback компонент при загрузке
const ModelLoader: React.FC = () => {
  return (
    <mesh>
      <boxGeometry args={[1, 2, 0.5]} />
      <meshStandardMaterial color="#6b7280" />
    </mesh>
  );
};

const SceneViewer: React.FC = () => {
  return (
    <div className={styles.scene}>
      <div className={styles.overlay}>
        <div className={styles.stats}>Аватар • 3D Сцена</div>
      </div>

      <Canvas
        camera={{ position: [0, 1.5, 3], fov: 50 }}
        className={styles.canvas}
        shadows
      >
        {/* Освещение */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={0.8}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        {/* Окружение */}
        {/* <Environment preset="city" /> */}

        {/* Аватар с загрузкой */}
        <Suspense fallback={<ModelLoader />}>
          <AvatarModel />
        </Suspense>

        {/* Пол */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -1, 0]}
          receiveShadow
        >
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#1f2937" />
        </mesh>

        {/* Управление камерой */}
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          minDistance={1.5}
          maxDistance={10}
          target={[0, 1, 0]}
        />
      </Canvas>
    </div>
  );
};

export default SceneViewer;
