import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function Canvas3D({
  model,
  physicsConfig,
  isSimulating,
  foldState,
  currentFoldStep,
  creasePattern,
  onMeshCreated,
}) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const meshRef = useRef(null);
  const rendererRef = useRef(null);
  const airParticlesRef = useRef([]);
  const velocitiesRef = useRef([]); // Store vertex velocities for physics
  const particleSystemRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050B14);
    scene.fog = new THREE.Fog(0x050B14, 20, 80);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      60,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(5, 3, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 2;
    controls.maxDistance = 30;

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(8, 15, 8);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.left = -20;
    directionalLight.shadow.camera.right = 20;
    directionalLight.shadow.camera.top = 20;
    directionalLight.shadow.camera.bottom = -20;
    scene.add(directionalLight);

    const blueLight = new THREE.PointLight(0x3B82F6, 1.2, 30);
    blueLight.position.set(-8, 4, -8);
    scene.add(blueLight);

    const cyanLight = new THREE.PointLight(0x06B6D4, 1, 25);
    cyanLight.position.set(8, 3, 8);
    scene.add(cyanLight);

    // Grid helper
    const gridHelper = new THREE.GridHelper(25, 25, 0x3B82F6, 0x1E293B);
    gridHelper.material.opacity = 0.25;
    gridHelper.material.transparent = true;
    gridHelper.position.y = -2;
    scene.add(gridHelper);

    // Create paper mesh with proper physics
    const createPaperMesh = () => {
      const geometry = new THREE.PlaneGeometry(4, 4, 60, 60);
      const originalPositions = geometry.attributes.position.array.slice();
      geometry.userData.originalPositions = originalPositions;

      const material = new THREE.MeshPhysicalMaterial({
        color: 0xf0f0f0,
        metalness: 0.02,
        roughness: 0.6,
        transmission: 0.1,
        thickness: 0.5,
        side: THREE.DoubleSide,
        wireframe: false,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.rotation.x = -Math.PI / 6;
      mesh.position.y = 0.5;

      scene.add(mesh);
      meshRef.current = mesh;

      // Initialize velocities for each vertex
      velocitiesRef.current = new Array(geometry.attributes.position.count).fill(null).map(() => 
        new THREE.Vector3(0, 0, 0)
      );

      if (onMeshCreated) onMeshCreated(mesh);
    };

    createPaperMesh();

    // Create advanced air particle system
    const createAirParticles = () => {
      const particleCount = 400;
      const positions = new Float32Array(particleCount * 3);
      const velocities = [];

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 15;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 15;

        velocities.push(new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02
        ));
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        color: 0x06B6D4,
        size: 0.08,
        transparent: true,
        opacity: 0.5,
        sizeAttenuation: true,
      });

      const particles = new THREE.Points(geometry, material);
      particles.visible = false;
      scene.add(particles);

      particleSystemRef.current = { particles, velocities, positions };
      airParticlesRef.current = velocities;
    };

    createAirParticles();

    // Animation loop with physics
    let animationId;
    let time = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      time += 0.016; // ~60fps

      if (meshRef.current) {
        const mesh = meshRef.current;
        const geometry = mesh.geometry;
        const positions = geometry.attributes.position;
        const originalPositions = geometry.userData.originalPositions;

        const foldAngle = foldState?.manualFoldAngle || 0;
        const foldProgress = foldAngle / 180;

        // Apply base folding geometry
        for (let i = 0; i < positions.count; i++) {
          const origX = originalPositions[i * 3];
          const origY = originalPositions[i * 3 + 1];
          const origZ = originalPositions[i * 3 + 2];

          let x = origX;
          let y = origY;
          let z = origZ;

          // Paper airplane folding
          if (model === 'paper_airplane' && foldProgress > 0) {
            if (currentFoldStep >= 0 && x > 0) {
              const centerFoldIntensity = Math.min(foldProgress * 1.5, 1);
              const angle = centerFoldIntensity * Math.PI * 0.95;
              const dist = x;
              x = dist * Math.cos(angle);
              z = origZ + dist * Math.sin(angle);
            }

            if (currentFoldStep >= 1 && y > 0.5) {
              const noseFoldProg = Math.min((foldProgress - 0.33) * 2, 1);
              if (noseFoldProg > 0) {
                const localX = Math.abs(x);
                const localY = y - 0.5;
                if (localX > 0.1) {
                  const noseFoldAngle = noseFoldProg * (Math.PI / 4);
                  const rotX = localX * Math.cos(noseFoldAngle);
                  const addZ = localX * Math.sin(noseFoldAngle);
                  x = x > 0 ? rotX : -rotX;
                  z += addZ * 0.2;
                }
              }
            }

            if (currentFoldStep >= 2 && foldProgress > 0.6) {
              const wingFoldProg = Math.min((foldProgress - 0.6) * 2.5, 1);
              if (wingFoldProg > 0 && Math.abs(y) < 0.3) {
                const wingBend = wingFoldProg * (Math.PI / 5);
                z += Math.sin(wingBend) * 0.15;
              }
            }
          }

          // Store base position for physics
          positions.setXYZ(i, x, y, z);
        }

        geometry.attributes.position.needsUpdate = true;

        // Apply physics forces when simulating
        if (isSimulating && foldProgress > 0.3) {
          const windDir = new THREE.Vector3(
            physicsConfig.windDirection?.x || 1,
            0,
            physicsConfig.windDirection?.z || 0
          ).normalize();

          const windForce = physicsConfig.windStrength * 0.08;
          const gravity = physicsConfig.gravity * 0.01;
          const airDensity = physicsConfig.airDensity;
          const damping = 0.92;

          // Apply forces to vertices
          for (let i = 0; i < positions.count; i++) {
            const vel = velocitiesRef.current[i];
            const x = positions.getX(i);
            const y = positions.getY(i);
            const z = positions.getZ(i);

            // Wind force (more effect on edges)
            const distFromCenter = Math.sqrt(x * x + y * y);
            const edgeFactor = Math.min(distFromCenter / 2.5, 1);

            vel.add(windDir.clone().multiplyScalar(windForce * edgeFactor * airDensity));

            // Gravity
            vel.y -= gravity * (1 - edgeFactor * 0.5);

            // Air resistance
            vel.multiplyScalar(damping);

            // Apply velocity with position constraints
            const newX = x + vel.x;
            const newY = y + vel.y;
            const newZ = z + vel.z;

            // Keep paper from flying away
            if (Math.abs(newX) < 3 && Math.abs(newY) < 3 && Math.abs(newZ) < 3) {
              positions.setXYZ(i, newX, newY, newZ);
            }

            // Add turbulence
            const turbulence = Math.sin(time + i) * 0.002 * windForce;
            vel.x += (Math.random() - 0.5) * turbulence;
            vel.z += (Math.random() - 0.5) * turbulence;
          }

          geometry.attributes.position.needsUpdate = true;
          geometry.computeVertexNormals();

          // Slight mesh rotation from wind
          mesh.rotation.z += windForce * 0.0002;
        }
      }

      // Update air particles
      if (particleSystemRef.current) {
        const { particles, velocities, positions } = particleSystemRef.current;
        particles.visible = isSimulating;

        if (isSimulating) {
          const windDir = new THREE.Vector3(
            physicsConfig.windDirection?.x || 1,
            0,
            physicsConfig.windDirection?.z || 0
          ).normalize();

          const windForce = physicsConfig.windStrength * 0.0015;
          const gravityForce = physicsConfig.gravity * 0.002;

          velocities.forEach((vel, idx) => {
            // Wind acceleration
            vel.add(windDir.clone().multiplyScalar(windForce));

            // Gravity
            vel.y -= gravityForce;

            // Damping
            vel.multiplyScalar(0.98);

            // Update position
            positions[idx * 3] += vel.x;
            positions[idx * 3 + 1] += vel.y;
            positions[idx * 3 + 2] += vel.z;

            // Reset if out of bounds
            if (Math.abs(positions[idx * 3]) > 20 || Math.abs(positions[idx * 3 + 1]) > 15) {
              positions[idx * 3] = (Math.random() - 0.5) * 15;
              positions[idx * 3 + 1] = (Math.random() - 0.5) * 12;
              positions[idx * 3 + 2] = (Math.random() - 0.5) * 15;
              vel.set(0, 0, 0);
            }
          });

          particles.geometry.attributes.position.needsUpdate = true;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      if (mountRef.current && renderer.domElement && mountRef.current.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer.dispose();
    };
  }, [model, isSimulating, physicsConfig, foldState, currentFoldStep, creasePattern, onMeshCreated]);

  return (
    <div
      ref={mountRef}
      className="w-full h-full rounded-lg overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950"
      style={{ minHeight: '500px' }}
    />
  );
}
