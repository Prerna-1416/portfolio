import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { reducedMotion } from '../hooks'

function Scene() {
  const pts = useRef<THREE.Points>(null)
  const knot = useRef<THREE.Mesh>(null)
  const count = window.innerWidth < 768 ? 300 : 750

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const gold = new THREE.Color('#b18a46')
    const grey = new THREE.Color('#8a8578')
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 4
      const c = Math.random() > 0.6 ? gold : grey
      c.toArray(colors, i * 3)
    }
    return { positions, colors }
  }, [count])

  useFrame((state, dt) => {
    if (reducedMotion()) return
    const scroll = window.scrollY / Math.max(1, document.body.scrollHeight - innerHeight)
    const { x, y } = state.pointer
    if (pts.current) {
      pts.current.rotation.y += dt * 0.02
      pts.current.rotation.x = THREE.MathUtils.damp(pts.current.rotation.x, scroll * 1.2 + y * 0.1, 3, dt)
      pts.current.position.y = scroll * 6
    }
    if (knot.current) {
      knot.current.rotation.x += dt * 0.15
      knot.current.rotation.y += dt * 0.2
      knot.current.position.x = THREE.MathUtils.damp(knot.current.position.x, 4.5 + x * 0.8, 3, dt)
      knot.current.position.y = THREE.MathUtils.damp(knot.current.position.y, 1 - scroll * 8 + y * 0.5, 3, dt)
    }
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, x * 0.6, 3, dt)
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <>
      <points ref={pts}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.05} vertexColors transparent opacity={0.75} sizeAttenuation depthWrite={false} />
      </points>
      <mesh ref={knot} position={[4.5, 1, -2]}>
        <torusKnotGeometry args={[1.2, 0.3, 140, 14]} />
        <meshBasicMaterial color="#b18a46" wireframe transparent opacity={0.24} />
      </mesh>
    </>
  )
}

export default function Background() {
  return (
    <div className="bg-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 55 }}
        dpr={[1, 1.4]}
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
