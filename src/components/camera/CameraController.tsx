import { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { gsap } from 'gsap'
import { Vector3 } from 'three'
import type { CameraPosition } from '../../data/cameraPositions'

interface CameraControllerProps {
  target: CameraPosition
}

function CameraController({ target }: CameraControllerProps) {
  // useThree gives us direct access to the Three.js camera and a
  // controls reference from inside the Canvas context
  const { camera } = useThree()

  // useRef stores the current look-at target as a Three.js Vector3
  // We animate this object's values so the camera smoothly pans
  const lookAtRef = useRef(new Vector3(...target.target))

  useEffect(() => {
    // Animate the camera position
    gsap.to(camera.position, {
      x: target.position[0],
      y: target.position[1],
      z: target.position[2],
      duration: 2.5,
      ease: 'power2.inOut',
    })

    // Animate the look-at target simultaneously
    gsap.to(lookAtRef.current, {
      x: target.target[0],
      y: target.target[1],
      z: target.target[2],
      duration: 2.5,
      ease: 'power2.inOut',
      // On every animation tick, apply the look-at to the camera
      onUpdate: () => {
        camera.lookAt(lookAtRef.current)
      },
    })
  }, [target, camera])

  return null
}

export default CameraController