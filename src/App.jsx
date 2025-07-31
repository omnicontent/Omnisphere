import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, useTexture } from '@react-three/drei';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';
import * as THREE from 'three';

// Color palette for the marbles
const COLORS = [
  [0, 100, 50],    // Green
  [60, 100, 50],   // Yellow
  [150, 100, 50],  // Cyan
  [240, 70, 60],   // Blue
  [0, 0, 80]       // Dark
];

// Main App component
function App() {
  const [step, setStep] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);
  
  const { hsl } = useSpring({
    hsl: COLORS[step % COLORS.length],
    config: { tension: 50 }
  });

  // Create gradient background based on marble color
  const background = hsl.to(([h, s, l]) => 
    `radial-gradient(hsl(${h}, ${0.7 * s}%, ${l}%), hsl(${h}, ${0.4 * s}%, ${0.2 * l}%))`
  );

  // Enhanced mouse tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setIsInteracting(true);
    const handleMouseLeave = () => setIsInteracting(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <motion.div 
      style={{ 
        background, 
        width: '100%', 
        height: '100%',
        position: 'relative',
        overflow: 'hidden'
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Enhanced cursor trail effect */}
      <CursorTrail mousePosition={mousePosition} isInteracting={isInteracting} />
      
      {/* Particle system */}
      <ParticleSystem step={step} />
      
      {/* Glow effect around cursor */}
      <CursorGlow mousePosition={mousePosition} isInteracting={isInteracting} />
      
      <Canvas camera={{ position: [0, 0, 2] }}>
        <Suspense fallback={null}>
          <OrbitControls 
            autoRotate={true} 
            enableRotate={false} 
            enablePan={false} 
            enableZoom={false}
            autoRotateSpeed={0.5}
          />
          <MarbleScene step={step} setStep={setStep} />
          <Environment preset="warehouse" />
          <LightingSystem step={step} />
        </Suspense>
      </Canvas>
    </motion.div>
  );
}

// Enhanced cursor trail effect component
function CursorTrail({ mousePosition, isInteracting }) {
  const [trail, setTrail] = useState([]);
  const trailRef = useRef([]);
  const lastMousePos = useRef(mousePosition);

  useEffect(() => {
    if (!isInteracting) return;

    const distance = Math.sqrt(
      Math.pow(mousePosition.x - lastMousePos.current.x, 2) +
      Math.pow(mousePosition.y - lastMousePos.current.y, 2)
    );

    if (distance > 5) { // Only add point if mouse moved enough
      const newPos = { 
        x: mousePosition.x, 
        y: mousePosition.y,
        timestamp: Date.now()
      };
      
      trailRef.current = [...trailRef.current, newPos].slice(-25);
      setTrail([...trailRef.current]);
      lastMousePos.current = mousePosition;
    }
  }, [mousePosition, isInteracting]);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
      {trail.map((pos, index) => {
        const age = Date.now() - pos.timestamp;
        const opacity = Math.max(0, 0.4 - (age / 1000) * 0.4);
        const scale = Math.max(0.1, 1 - (index * 0.04));
        
        return (
          <motion.div
            key={pos.timestamp + index}
            style={{
              position: 'absolute',
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: `hsl(${240 + index * 8}, 80%, 70%)`,
              left: pos.x - 3,
              top: pos.y - 3,
              opacity,
              scale,
              filter: 'blur(1px)',
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale, 
              opacity,
              x: Math.sin(index * 0.5) * 2,
              y: Math.cos(index * 0.5) * 2
            }}
            transition={{ duration: 0.2 }}
          />
        );
      })}
    </div>
  );
}

// Cursor glow effect
function CursorGlow({ mousePosition, isInteracting }) {
  const glowSize = useSpring({
    size: isInteracting ? 100 : 0,
    config: { tension: 300, friction: 30 }
  });

  return (
    <motion.div
      style={{
        position: 'absolute',
        width: glowSize.size,
        height: glowSize.size,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 50%, transparent 100%)',
        left: mousePosition.x - glowSize.size / 2,
        top: mousePosition.y - glowSize.size / 2,
        pointerEvents: 'none',
        zIndex: 5,
        filter: 'blur(10px)',
      }}
      animate={{
        x: Math.sin(Date.now() * 0.001) * 5,
        y: Math.cos(Date.now() * 0.001) * 5,
      }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

// Particle system component
function ParticleSystem({ step }) {
  const [particles, setParticles] = useState([]);
  
  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 0.5 + 0.1,
      opacity: Math.random() * 0.3 + 0.1,
      color: `hsl(${240 + step * 20}, 70%, 60%)`
    }));
    setParticles(newParticles);
  }, [step]);

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => prev.map(particle => ({
        ...particle,
        y: particle.y - particle.speed,
        opacity: particle.y < 0 ? 0 : particle.opacity
      })).filter(particle => particle.y > -10));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          style={{
            position: 'absolute',
            width: particle.size,
            height: particle.size,
            borderRadius: '50%',
            background: particle.color,
            left: particle.x,
            top: particle.y,
            opacity: particle.opacity,
          }}
          animate={{
            y: particle.y,
            opacity: particle.opacity,
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      ))}
    </div>
  );
}

// Enhanced lighting system
function LightingSystem({ step }) {
  const lightColor = COLORS[step % COLORS.length];
  
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight 
        position={[10, 10, 10]} 
        intensity={1}
        color={`hsl(${lightColor[0]}, ${lightColor[1]}%, ${lightColor[2]}%)`}
      />
      <pointLight 
        position={[-10, -10, -10]} 
        intensity={0.5}
        color={`hsl(${lightColor[0]}, ${lightColor[1]}%, ${lightColor[2]}%)`}
      />
    </>
  );
}

// Marble scene component
function MarbleScene({ step, setStep }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  
  const { scale } = useSpring({
    scale: isPressed && isHovered ? 0.95 : 1,
    config: { friction: 15, tension: 300 }
  });

  return (
    <group>
      <motion.group
        scale={scale}
        onPointerEnter={() => setIsHovered(true)}
        onPointerOut={() => setIsHovered(false)}
        onClick={() => setStep(step + 1)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <mesh>
          <sphereGeometry args={[1, 64, 32]} />
          <MarbleMaterial step={step} roughness={0.1} />
        </mesh>
      </motion.group>
      
      {/* Invisible click area */}
      <mesh
        args={[100, 100, 100]}
        onPointerDown={() => setIsPressed(true)}
        onPointerUp={() => setIsPressed(false)}
      >
        <meshBasicMaterial side={THREE.BackSide} visible={false} />
      </mesh>
    </group>
  );
}

// Marble material with shader effects
function MarbleMaterial({ step, roughness }) {
  const noiseTexture = useTexture('noise.jpg');
  const noise3DTexture = useTexture('noise3D.jpg');
  
  noiseTexture.minFilter = noise3DTexture.minFilter = THREE.LinearFilter;
  noise3DTexture.wrapS = noise3DTexture.wrapT = THREE.Repeat;

  const [uniforms, setUniforms] = useState(() => ({
    time: { value: 0 },
    colorA: { value: new THREE.Color(0, 0, 0) },
    colorB: { value: new THREE.Color(1, 0, 0) },
    heightMap: { value: noiseTexture },
    displacementMap: { value: noise3DTexture },
    iterations: { value: 48 },
    depth: { value: 0.6 },
    smoothing: { value: 0.2 },
    displacement: { value: 0.1 }
  }));

  const { timeOffset } = useSpring({
    hsl: COLORS[step % COLORS.length],
    timeOffset: 0.2 * step,
    config: { tension: 50 },
    onChange: ({ value: { hsl } }) => {
      const [h, s, l] = hsl;
      uniforms.colorB.value.setHSL(h / 360, s / 100, l / 100);
    }
  });

  useFrame(({ clock }) => {
    uniforms.time.value = timeOffset.get() + 0.05 * clock.elapsedTime;
  });

  const onBeforeCompile = (shader) => {
    shader.uniforms = { ...shader.uniforms, ...uniforms };
    
    // Add vertex shader modifications
    shader.vertexShader = `
      varying vec3 v_pos;
      varying vec3 v_dir;
    ` + shader.vertexShader;
    
    shader.vertexShader = shader.vertexShader.replace(
      /void main\(\) {/,
      (match) => match + `
        v_dir = position - cameraPosition; // Points from camera to vertex
        v_pos = position;
      `
    );

    // Add fragment shader modifications
    shader.fragmentShader = `
      #define FLIP vec2(1., -1.)
      
      uniform vec3 colorA;
      uniform vec3 colorB;
      uniform sampler2D heightMap;
      uniform sampler2D displacementMap;
      uniform int iterations;
      uniform float depth;
      uniform float smoothing;
      uniform float displacement;
      uniform float time;
      
      varying vec3 v_pos;
      varying vec3 v_dir;
    ` + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      /void main\(\) {/,
      (match) => `
        /**
         * @param p - Point to displace
         * @param strength - How much the map can displace the point
         * @returns Point with scrolling displacement applied
         */
        vec3 displacePoint(vec3 p, float strength) {
          vec2 uv = equirectUv(normalize(p));
          vec2 scroll = vec2(time, 0.);
          vec3 displacementA = texture(displacementMap, uv + scroll).rgb; // Upright
          vec3 displacementB = texture(displacementMap, uv * FLIP - scroll).rgb; // Upside down
          
          // Center the range to [-0.5, 0.5], note the range of their sum is [-1, 1]
          displacementA -= 0.5;
          displacementB -= 0.5;
          
          return p + strength * (displacementA + displacementB);
        }
        
        /**
         * @param rayOrigin - Point on sphere
         * @param rayDir - Normalized ray direction
         * @returns Diffuse RGB color
         */
        vec3 marchMarble(vec3 rayOrigin, vec3 rayDir) {
          float perIteration = 1. / float(iterations);
          vec3 deltaRay = rayDir * perIteration * depth;

          // Start at point of intersection and accumulate volume
          vec3 p = rayOrigin;
          float totalVolume = 0.;

          for (int i=0; i<iterations; ++i) {
            // Read heightmap from spherical direction of displaced ray position
            vec3 displaced = displacePoint(p, displacement);
            vec2 uv = equirectUv(normalize(displaced));
            float heightMapVal = texture(heightMap, uv).r;

            // Take a slice of the heightmap
            float height = length(p); // 1 at surface, 0 at core, assuming radius = 1
            float cutoff = 1. - float(i) * perIteration;
            float slice = smoothstep(cutoff, cutoff + smoothing, heightMapVal);

            // Accumulate the volume and advance the ray forward one step
            totalVolume += slice * perIteration;
            p += deltaRay;
          }
          return mix(colorA, colorB, totalVolume);
        }
      ` + match
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      /vec4 diffuseColor.*;/,
      `
      vec3 rayDir = normalize(v_dir);
      vec3 rayOrigin = v_pos;
      
      vec3 rgb = marchMarble(rayOrigin, rayDir);
      vec4 diffuseColor = vec4(rgb, 1.);
      `
    );
  };

  return (
    <meshStandardMaterial
      {...{ roughness }}
      onBeforeCompile={onBeforeCompile}
      onUpdate={(material) => material.needsUpdate = true}
      customProgramCacheKey={() => onBeforeCompile.toString()}
    />
  );
}

// Suspense wrapper
function Suspense({ children, fallback }) {
  return fallback || children;
}

export default App;