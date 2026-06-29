function Monitor({ position }: { position: [number, number, number] }) {
  return (
    <>
      <mesh position={[position[0], position[1] + 2.5, position[2]]}>
        <boxGeometry args={[2.4, 1.4, 0.1]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[position[0], position[1] + 2.5, position[2] + 0.06]}>
        <boxGeometry args={[2.2, 1.2, 0.01]} />
        <meshStandardMaterial color="#0a1628" emissive="#1a4a8a" emissiveIntensity={1.5} />
      </mesh>
      <mesh position={[position[0], position[1] + 1.65, position[2]]}>
        <boxGeometry args={[0.1, 0.8, 0.1]} />
        <meshStandardMaterial color="#2E2E2E" metalness={0.8} />
      </mesh>
      <pointLight
        position={[position[0], position[1] + 2.5, position[2] + 0.5]}
        intensity={5}
        color="#1a4a8a"
        distance={4}
        decay={2}
      />
    </>
  )
}

export default Monitor