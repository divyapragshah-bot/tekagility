import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField() {
  const pointsRef = useRef()
  const count = 3000

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 2.5 + Math.random() * 1.5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03) * 0.1
    }
  })

  return (
    <Points ref={pointsRef} positions={positions}>
      <PointMaterial size={0.015} color="#00D4FF" sizeAttenuation transparent opacity={0.5} />
    </Points>
  )
}

function NeuralLines() {
  const meshRef = useRef()
  const lineCount = 40

  const linePositions = useMemo(() => {
    const positions = []
    for (let i = 0; i < lineCount; i++) {
      const r = 1.8
      const theta1 = Math.random() * Math.PI * 2
      const phi1 = Math.acos(2 * Math.random() - 1)
      const theta2 = Math.random() * Math.PI * 2
      const phi2 = Math.acos(2 * Math.random() - 1)
      positions.push(
        r * Math.sin(phi1) * Math.cos(theta1),
        r * Math.sin(phi1) * Math.sin(theta1),
        r * Math.cos(phi1),
        r * Math.sin(phi2) * Math.cos(theta2),
        r * Math.sin(phi2) * Math.sin(theta2),
        r * Math.cos(phi2)
      )
    }
    return new Float32Array(positions)
  }, [])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))
    return geo
  }, [linePositions])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.08
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.03
    }
  })

  return (
    <lineSegments ref={meshRef} geometry={geometry}>
      <lineBasicMaterial color="#7B2FBE" transparent opacity={0.3} />
    </lineSegments>
  )
}

function CoreOrb() {
  const meshRef = useRef()
  const innerRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.15
      meshRef.current.rotation.z = t * 0.08
      const scale = 1 + Math.sin(t * 1.5) * 0.04
      meshRef.current.scale.setScalar(scale)
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.2
      innerRef.current.rotation.x = t * 0.12
    }
  })

  return (
    <group>
      {/* Outer ring */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.6, 32, 32]} />
        <meshPhongMaterial
          color="#00D4FF" wireframe transparent opacity={0.08}
          emissive="#00D4FF" emissiveIntensity={0.3}
        />
      </mesh>
      {/* Mid shell */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[1.2, 24, 24]} />
        <meshPhongMaterial
          color="#7B2FBE" wireframe transparent opacity={0.12}
          emissive="#7B2FBE" emissiveIntensity={0.4}
        />
      </mesh>
      {/* Core */}
      <mesh>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshPhongMaterial
          color="#050510" transparent opacity={0.9}
          emissive="#00D4FF" emissiveIntensity={0.15}
        />
      </mesh>
      {/* Core glow */}
      <mesh>
        <sphereGeometry args={[0.72, 32, 32]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.06} />
      </mesh>
    </group>
  )
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} color="#00D4FF" intensity={2} />
      <pointLight position={[-5, -5, -5]} color="#7B2FBE" intensity={1.5} />
      <pointLight position={[0, 0, 6]} color="#ffffff" intensity={0.5} />
    </>
  )
}

export default function NeuralOrb({ size = 500 }) {
  return (
    <div style={{ width: size, height: size, maxWidth: '100%' }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <Lights />
        <CoreOrb />
        <NeuralLines />
        <ParticleField />
      </Canvas>
    </div>
  )
}
