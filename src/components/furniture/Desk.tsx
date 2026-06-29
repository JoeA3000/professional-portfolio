function Desk({ position }: { position: [number, number, number] }) {
  return (
    <>
      <mesh position={[position[0], position[1] + 1.5, position[2]]}>
        <boxGeometry args={[4, 0.1, 2]} />
        <meshStandardMaterial color="#3a2a1a" roughness={0.8} />
      </mesh>
      <mesh position={[position[0] - 1.8, position[1] + 0.75, position[2]]}>
        <boxGeometry args={[0.1, 1.5, 0.1]} />
        <meshStandardMaterial color="#2E2E2E" metalness={0.8} />
      </mesh>
      <mesh position={[position[0] + 1.8, position[1] + 0.75, position[2]]}>
        <boxGeometry args={[0.1, 1.5, 0.1]} />
        <meshStandardMaterial color="#2E2E2E" metalness={0.8} />
      </mesh>
    </>
  )
}

export default Desk