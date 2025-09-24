import React from "react";
import { useAppSelector } from "../../hooks/redux";
// import { useAnimations, useGLTF } from "@react-three/drei";

const AvatarModel: React.FC = () => {
  const avatar = useAppSelector((state) => state.avatar);

  // Рассчитываем масштаб based on роста
  const heightScale = avatar.height / 175; // 175 - базовый рост

  return (
    <group scale={[1, heightScale, 1]} position={[0, -1, 0]}>
      {/* Голова */}
      <mesh position={[0, 1.7, 0]} castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#f0d9c5" />
      </mesh>

      {/* Тело - меняем размер based on телосложения */}
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry
          args={[
            avatar.bodyType === "slim" ? 0.25 : 0.3,
            avatar.bodyType === "slim" ? 0.35 : 0.4,
            0.8,
            16,
          ]}
        />
        <meshStandardMaterial color="#4f46e5" />
      </mesh>

      {/* Ноги */}
      <mesh position={[-0.15, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.6, 8]} />
        <meshStandardMaterial color="#1e40af" />
      </mesh>
      <mesh position={[0.15, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.6, 8]} />
        <meshStandardMaterial color="#1e40af" />
      </mesh>

      {/* Руки */}
      <mesh position={[-0.4, 1.1, 0]} rotation={[0, 0, 0.5]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.6, 8]} />
        <meshStandardMaterial color="#f0d9c5" />
      </mesh>
      <mesh position={[0.4, 1.1, 0]} rotation={[0, 0, -0.5]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.6, 8]} />
        <meshStandardMaterial color="#f0d9c5" />
      </mesh>
    </group>
  );
};

export default AvatarModel;
