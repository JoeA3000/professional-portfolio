/**
 * Garage.tsx
 * ==========
 * Loads the combined garage GLB (garage + car + desk + PC, exported from
 * Blender) and drives the camera with hardcoded named positions/targets.
 *
 * WHY HARDCODED (not read from the GLB): the GLB's own marker empties kept
 * exporting with stale coordinates after several Blender sessions/crashes,
 * and chasing that down further wasn't worth the time pressure. These values
 * are reasonable starting guesses for a ~12m x 20m single F1 bay with the car
 * centered, desk to the left, PC on the desk -- TUNE THEM BY EYE once this is
 * running; that's the fastest path to "looks right" regardless of source.
 *
 * INSTALL:  npm install @react-three/postprocessing postprocessing
 */

import { useRef, useLayoutEffect } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { useGLTF, MeshReflectorMaterial, Environment, ContactShadows } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import gsap from 'gsap'

const GARAGE_URL = '/garage.glb'

// Measured directly from the model: the garage floor's actual lowest point.
// The reflective floor plane and ContactShadows both need to sit here, not
// at y=0, or they clip up through the car/desk/PC the way they were before.
const FLOOR_Y = -0.332

export type GarageView = 'HOME' | 'PC' | 'SUMMARY'

// --- CAMERA MARKERS -----------------------------------------------------
// HOME from measured car bounds: center=[0.92,0.16,-1.58] size=[3.29,0.89,1.39]
// Car rotation confirmed -90deg on Y -- "front" faces along Z, not X.
// PC from measured Gaming_PC center=[0.16,0.23,-2.83], approached from -X.
// SUMMARY targets Object_33, CONFIRMED via in-browser click (the most
// reliable method -- world position read directly from Three.js, no manual
// parent-chain math or axis conversion needed): center=[3.28,0.65,-2.46].
const MARKERS: Record<GarageView, { pos: [number, number, number]; tgt: [number, number, number] }> = {
  HOME:    { pos: [-5.0, 1.46,  0.42], tgt: [0.92, 0.46, -1.58] },
  PC:      { pos: [-1.04, 0.78, -3.13], tgt: [0.16, 0.58, -2.83] },
  SUMMARY: { pos: [1.3,  0.85, -2.0],  tgt: [3.28, 0.65, -2.46] },
}
// -----------------------------------------------------------------------------

function GarageModel() {
  const { scene } = useGLTF(GARAGE_URL)
  return <primitive object={scene} />
}

function ReflectiveFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR_Y + 0.005, 0]}>
      <planeGeometry args={[18, 22]} />
      <MeshReflectorMaterial
        resolution={512}
        mirror={0.3}
        blur={[500, 140]}
        mixBlur={1}
        mixStrength={0.8}
        roughness={0.95}
        depthScale={1.0}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#0a0d14"
        metalness={0.5}
      />
    </mesh>
  )
}

function CameraRig({ view }: { view: GarageView }) {
  const camera = useThree((s) => s.camera)
  const target = useRef(new THREE.Vector3(...MARKERS.HOME.tgt))

  useLayoutEffect(() => {
    const m = MARKERS[view]
    gsap.to(camera.position, {
      x: m.pos[0], y: m.pos[1], z: m.pos[2],
      duration: 1.6, ease: 'power3.inOut', overwrite: 'auto',
    })
    gsap.to(target.current, {
      x: m.tgt[0], y: m.tgt[1], z: m.tgt[2],
      duration: 1.6, ease: 'power3.inOut', overwrite: 'auto',
    })
  }, [view, camera])

  useFrame(() => camera.lookAt(target.current))
  return null
}

export function Garage({ view }: { view: GarageView }) {
  return (
    <>
      {/* No <color attach="background"> here -- the canvas stays transparent
          so the CSS gradient on <body> (App.css) shows through at the edges
          of the 3D scene. Fog color is kept close to the gradient's mid-tone
          so the 3D scene and the page background blend rather than clash. */}
      <fogExp2 attach="fog" args={['#5a4a7a', 0.03]} />

      <ambientLight intensity={0.35} color="#cfd8e8" />
      <directionalLight position={[6, 9, 5]} intensity={1.2} color="#fff4e0" />
      <pointLight position={[-4, 4, -4]} intensity={20} distance={20} color="#ffe8c0" />

      <Environment preset="warehouse" environmentIntensity={0.3} />

      <GarageModel />
      <ReflectiveFloor />

      <ContactShadows
        position={[0, FLOOR_Y + 0.01, 0]}
        scale={14}
        far={5}
        blur={2.4}
        opacity={0.6}
        resolution={512}
        color="#000000"
      />

      <CameraRig view={view} />

      <EffectComposer>
        <Bloom luminanceThreshold={0.3} luminanceSmoothing={0.9} intensity={0.5} mipmapBlur />
        <Vignette offset={0.25} darkness={0.7} />
      </EffectComposer>
    </>
  )
}

useGLTF.preload(GARAGE_URL)