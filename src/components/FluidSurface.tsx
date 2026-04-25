import { useRef, useMemo, useState, useCallback } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
  uniform float uTime;
  uniform float uDisplacement;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 newPos = position;
    
    float ele = cos(0.2 * position.x + uTime) * 1.1;
    float ele2 = sin(0.4 * position.z + uTime * 0.2) * 1.1;
    float displacement = ele + 0.5 * ele2;
    
    newPos += normal * displacement;
    vElevation = displacement;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
  }
`

const fragmentShader = `
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform vec3 uColor4;
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+10.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  float fbm(vec3 x) {
    float v = 0.0;
    float a = 0.5;
    vec3 shift = vec3(100.0);
    for (int i = 0; i < 3; ++i) {
      v += a * snoise(x);
      x = x * 2.0 + shift;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 pos = vec3(vUv * 3.0, uTime * 0.1);
    float noise = fbm(pos);
    
    float mix1 = smoothstep(-0.5, 0.0, noise + vElevation * 0.3);
    float mix2 = smoothstep(0.0, 0.5, noise + vElevation * 0.3);
    float mix3 = smoothstep(0.3, 0.8, noise + vElevation * 0.3);
    
    vec3 color = mix(uColor1, uColor2, mix1);
    color = mix(color, uColor3, mix2);
    color = mix(color, uColor4, mix3 * 0.15);
    
    float highlight = pow(max(vElevation, 0.0), 2.0) * 0.3;
    color += vec3(0.0, 0.847, 0.627) * highlight * 0.2;
    
    gl_FragColor = vec4(color, 1.0);
  }
`

function FluidMesh() {
  const meshRef = useRef<THREE.Mesh>(null)
  const [clicked, setClicked] = useState(false)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDisplacement: { value: 0 },
      uColor1: { value: new THREE.Color('#050505') },
      uColor2: { value: new THREE.Color('#1A1A1A') },
      uColor3: { value: new THREE.Color('#2A2A2A') },
      uColor4: { value: new THREE.Color('#00D8A0') },
    }),
    []
  )

  useFrame((state) => {
    const { clock } = state
    uniforms.uTime.value = clock.getElapsedTime()
    if (clicked) {
      uniforms.uDisplacement.value += 0.4
      setClicked(false)
    }
  })

  const handleClick = useCallback(() => {
    setClicked(true)
  }, [])

  return (
    <mesh ref={meshRef} onClick={handleClick}>
      <icosahedronGeometry args={[5, 50]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

export default function FluidSurface() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 2], fov: 20 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 5, 5]} intensity={0.8} />
        <pointLight position={[-5, -5, 3]} intensity={0.3} color="#00D8A0" />
        <FluidMesh />
      </Canvas>
    </div>
  )
}
