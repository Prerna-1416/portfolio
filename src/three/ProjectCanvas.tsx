import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Project } from '../data'

const ASPECT = 1.6
const H = 3

function coverTexture(tex: THREE.Texture) {
  const img = tex.image as { width: number; height: number }
  const ia = img.width / img.height
  tex.colorSpace = THREE.SRGBColorSpace
  if (ia > ASPECT) {
    tex.repeat.set(ASPECT / ia, 1)
    tex.offset.set((1 - ASPECT / ia) / 2, 0)
  } else {
    tex.repeat.set(1, ia / ASPECT)
    tex.offset.set(0, (1 - ia / ASPECT) / 2)
  }
  tex.needsUpdate = true
}

function generated(p: Project): THREE.Texture {
  const c = document.createElement('canvas')
  c.width = 1280
  c.height = 800
  const x = c.getContext('2d')!
  const g = x.createLinearGradient(0, 0, 1280, 800)
  g.addColorStop(0, '#14120d')
  g.addColorStop(1, p.accent)
  x.fillStyle = g
  x.fillRect(0, 0, 1280, 800)
  x.strokeStyle = 'rgba(246,241,231,0.07)'
  for (let i = 0; i < 1280; i += 64) {
    x.beginPath()
    x.moveTo(i, 0)
    x.lineTo(i, 800)
    x.stroke()
  }
  x.fillStyle = 'rgba(246,241,231,0.94)'
  x.font = '800 104px Manrope, sans-serif'
  x.fillText(p.title, 80, 440)
  x.font = '600 34px Manrope, sans-serif'
  x.fillStyle = 'rgba(246,241,231,0.62)'
  x.fillText(p.kicker, 84, 502)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function Card({ project }: { project: Project }) {
  const grp = useRef<THREE.Group>(null)
  const texRef = useRef<THREE.Texture | null>(null)
  const [tex, setTex] = useState<THREE.Texture | null>(null)
  const [hover, setHover] = useState(false)

  useEffect(() => {
    let alive = true
    const keep = (t: THREE.Texture) => {
      if (!alive) {
        t.dispose()
        return
      }
      texRef.current = t
      setTex(t)
    }
    if (project.image) {
      new THREE.TextureLoader().load(
        project.image,
        (t) => {
          coverTexture(t)
          keep(t)
        },
        undefined,
        () => alive && keep(generated(project)),
      )
    } else {
      keep(generated(project))
    }
    return () => {
      alive = false
      texRef.current?.dispose()
      texRef.current = null
    }
  }, [project])

  useFrame((state, dt) => {
    if (!grp.current) return
    const { x, y } = state.pointer
    const t = state.clock.elapsedTime
    grp.current.rotation.y = THREE.MathUtils.damp(grp.current.rotation.y, hover ? x * 0.32 : Math.sin(t * 0.35) * 0.07, 5, dt)
    grp.current.rotation.x = THREE.MathUtils.damp(grp.current.rotation.x, hover ? -y * 0.22 : 0, 5, dt)
    const s = THREE.MathUtils.damp(grp.current.scale.x, hover ? 1.05 : 1, 6, dt)
    grp.current.scale.setScalar(s)
    grp.current.position.y = Math.sin(t * 0.8) * 0.05
  })

  if (!tex) return null
  return (
    <group
      ref={grp}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHover(true)
      }}
      onPointerOut={() => setHover(false)}
    >
      <mesh>
        <planeGeometry args={[H * ASPECT, H, 1, 1]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[H * ASPECT + 0.12, H + 0.12]} />
        <meshBasicMaterial color={project.accent} transparent opacity={0.32} />
      </mesh>
    </group>
  )
}

export default function ProjectCanvas({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '150px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="project-canvas" ref={ref}>
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 4.35], fov: 45 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        style={{ touchAction: 'pan-y' }}
      >
        <Suspense fallback={null}>
          <Card project={project} />
        </Suspense>
      </Canvas>
    </div>
  )
}
