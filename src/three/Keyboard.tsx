import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox, Text } from '@react-three/drei'
import * as THREE from 'three'
import { SKILLS } from '../data'

type KeyProps = {
  index: number
  position: [number, number, number]
  active: boolean
  onHover: (i: number | null) => void
  onPress: (i: number) => void
  appear: number
}

function Key({ index, position, active, onHover, onPress, appear }: KeyProps) {
  const g = useRef<THREE.Group>(null)
  const mat = useRef<THREE.MeshStandardMaterial>(null)
  const [hover, setHover] = useState(false)
  const pressed = useRef(0)
  const skill = SKILLS[index]

  useFrame((state, dt) => {
    if (!g.current || !mat.current) return
    const t = state.clock.elapsedTime
    const shown = t > appear
    pressed.current = Math.max(0, pressed.current - dt * 4)
    const target = !shown ? -3 : hover || active ? 0.35 : 0
    const down = pressed.current > 0 ? -0.25 * Math.sin(pressed.current * Math.PI) : 0
    g.current.position.y = THREE.MathUtils.damp(g.current.position.y, target + down, 12, dt)
    const glow = hover || active ? 1 : 0
    mat.current.emissiveIntensity = THREE.MathUtils.damp(mat.current.emissiveIntensity, glow * 0.7, 10, dt)
  })

  return (
    <group position={position}>
      <group
        ref={g}
        position={[0, -3, 0]}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHover(true)
          onHover(index)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHover(false)
          onHover(null)
          document.body.style.cursor = ''
        }}
        onPointerDown={(e) => {
          e.stopPropagation()
          pressed.current = 1
          onPress(index)
        }}
      >
        <RoundedBox args={[0.95, 0.5, 0.95]} radius={0.12} smoothness={4}>
          <meshStandardMaterial ref={mat} color="#f4ecd8" emissive="#c9a24b" emissiveIntensity={0} roughness={0.45} metalness={0.15} />
        </RoundedBox>
        <Text position={[0, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.34} color="#1a1a1a" anchorX="center" anchorY="middle">
          {skill.mono}
        </Text>
      </group>
    </group>
  )
}

function Board({ cols, onHover, onPress, activeIdx }: { cols: number; onHover: (i: number | null) => void; onPress: (i: number) => void; activeIdx: number | null }) {
  const board = useRef<THREE.Group>(null)
  const light = useRef<THREE.PointLight>(null)
  const rows = Math.ceil(SKILLS.length / cols)

  useFrame((state, dt) => {
    if (!board.current || !light.current) return
    const { x, y } = state.pointer
    board.current.rotation.y = THREE.MathUtils.damp(board.current.rotation.y, x * 0.25, 4, dt)
    board.current.rotation.x = THREE.MathUtils.damp(board.current.rotation.x, -y * 0.12, 4, dt)
    light.current.position.set(x * 5, 2.5, -y * 4 + 1)
  })

  return (
    <group ref={board}>
      <RoundedBox args={[cols * 1.1 + 0.6, 0.3, rows * 1.1 + 0.6]} radius={0.15} position={[0, -0.35, 0]}>
        <meshStandardMaterial color="#2b2418" roughness={0.6} metalness={0.3} />
      </RoundedBox>
      {SKILLS.map((_, i) => {
        const c = i % cols
        const r = Math.floor(i / cols)
        return (
          <Key
            key={i}
            index={i}
            position={[(c - (cols - 1) / 2) * 1.1, 0, (r - (rows - 1) / 2) * 1.1]}
            active={activeIdx === i}
            onHover={onHover}
            onPress={onPress}
            appear={0.3 + i * 0.05}
          />
        )
      })}
      <pointLight ref={light} color="#ffd27a" intensity={22} distance={12} />
    </group>
  )
}

export default function Keyboard() {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState<number | null>(null)
  const [pressedIdx, setPressedIdx] = useState<number | null>(null)
  const [cols, setCols] = useState(window.innerWidth < 700 ? 4 : 8)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    const onResize = () => setCols(window.innerWidth < 700 ? 4 : 8)
    window.addEventListener('resize', onResize)
    return () => {
      io.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const shown = hovered ?? pressedIdx
  const skill = shown !== null ? SKILLS[shown] : null

  return (
    <div className="keyboard" ref={wrap}>
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, cols === 8 ? 8.5 : 11, cols === 8 ? 7 : 9], fov: 40 }}
        dpr={[1, 1.75]}
        onCreated={({ camera }) => camera.lookAt(0, 0, 0.3)}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[4, 8, 4]} intensity={1.4} />
        <Board cols={cols} onHover={setHovered} onPress={setPressedIdx} activeIdx={pressedIdx} />
      </Canvas>
      <div className="keyboard-info" aria-live="polite">
        {skill ? (
          <>
            <strong>{skill.name}</strong>
            <span>{skill.note}</span>
          </>
        ) : (
          <span>Hover or tap a key</span>
        )}
      </div>
    </div>
  )
}
