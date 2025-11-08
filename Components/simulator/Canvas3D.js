import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

export default function Canvas3D({ 
  model, 
  physicsConfig, 
  isSimulating,
  foldState,
  currentFoldStep,
  creasePattern,
  onMeshCreated 
}) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const meshRef = useRef(null);
  const rendererRef = useRef(null);
  const airParticlesRef = useRef([]);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050B14);
    scene.fog = new THREE.Fog(0x050B14, 10, 50);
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
    controls.maxDistance = 20;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    const blueLight = new THREE.PointLight(0x3B82F6, 1, 20);
    blueLight.position.set(-5, 3, -5);
    scene.add(blueLight);

    const cyanLight = new THREE.PointLight(0x06B6D4, 0.8, 15);
    cyanLight.position.set(5, 2, 5);
    scene.add(cyanLight);

    const gridHelper = new THREE.GridHelper(20, 20, 0x3B82F6, 0x1E293B);
    gridHelper.material.opacity = 0.3;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // Create paper mesh
    const createPaperMesh = () => {
      const geometry = new THREE.PlaneGeometry(4, 4, 40, 40);
      const originalPositions = geometry.attributes.position.array.slice();
      geometry.userData.originalPositions = originalPositions;

      const material = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.05,
        roughness: 0.5,
        transmission: 0,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.rotation.x = -Math.PI / 4;
      
      scene.add(mesh);
      meshRef.current = mesh;
      
      if (onMeshCreated) onMeshCreated(mesh);
    };

    createPaperMesh();

    // Create air particles
    const createAirParticles = () => {
      const particleCount = 300;
      const particles = [];

      for (let i = 0; i < particleCount; i++) {
        const geometry = new THREE.SphereGeometry(0.015, 6, 6);
        const material = new THREE.MeshBasicMaterial({
          color: new THREE.Color().setHSL(0.55 + Math.random() * 0.1, 0.7, 0.5),
          transparent: true,
          opacity: 0.4,
        });
        const particle = new THREE.Mesh(geometry, material);
        
        particle.position.set(
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 12
        );
        
        particle.userData.velocity = new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02,
          (Math.random() - 0.5) * 0.02
        );
        
        particle.visible = isSimulating;
        scene.add(particle);
        particles.push(particle);
      }

      return particles;
    };

    airParticlesRef.current = createAirParticles();

    // Animation loop
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      if (meshRef.current) {
        const mesh = meshRef.current;
        const geometry = mesh.geometry;
        const positions = geometry.attributes.position;
        const originalPositions = geometry.userData.originalPositions;

        const foldAngle = foldState?.manualFoldAngle || 0;
        const foldProgress = foldAngle / 180;

        // Apply folding based on crease pattern or preset
        for (let i = 0; i < positions.count; i++) {
          const originalX = originalPositions[i * 3];
          const originalY = originalPositions[i * 3 + 1];
          const originalZ = originalPositions[i * 3 + 2];

          let x = originalX;
          let y = originalY;
          let z = originalZ;

          // Paper airplane folding logic
          if (model === 'paper_airplane' && foldProgress > 0) {
            // Step 1: Center fold (valley fold along Y axis)
            if (currentFoldStep >= 0) {
              if (x > 0.02) {
                const foldIntensity = Math.min(foldProgress * 1.5, 1);
                const angleRad = foldIntensity * Math.PI;
                const distance = x;
                x = distance * Math.cos(angleRad);
                z = originalZ + distance * Math.sin(angleRad);
              }
            }

            // Step 2: Nose folds (fold top corners to center)
            if (currentFoldStep >= 1 && y > 0.5) {
              const noseFoldProgress = Math.min((foldProgress - 0.3) * 2, 1);
              if (noseFoldProgress > 0) {
                const localX = Math.abs(x);
                const localY = y - 0.5;
                
                if (localX > 0.1 && localY > 0) {
                  const foldAngleRad = noseFoldProgress * (Math.PI / 3);
                  const rotatedX = localX * Math.cos(foldAngleRad);
                  const addZ = localX * Math.sin(foldAngleRad) * (localY / 1.5);
                  
                  x = x > 0 ? rotatedX : -rotatedX;
                  z += addZ * 0.3;
                }
              }
            }

            // Step 3: Wing folds (fold wings down)
            if (currentFoldStep >= 2) {
              const wingFoldProgress = Math.min((foldProgress - 0.6) * 3, 1);
              if (wingFoldProgress > 0 && y < 0 && Math.abs(x) > 0.3) {
                const wingAngle = wingFoldProgress * (Math.PI / 6);
                const localY = Math.abs(y);
                const localX = Math.abs(x) - 0.3;
                
                if (localX > 0) {
                  const newY = localY * Math.cos(wingAngle) - localX * 0.3 * Math.sin(wingAngle);
                  const addZ = localY * Math.sin(wingAngle) * 0.5;
                  
                  y = -newY;
                  z += addZ;
                }
              }
            }
          }

          // Apply wind physics when simulating
          if (isSimulating && foldProgress > 0.3) {
            const time = Date.now() * 0.001;
            const windStrength = physicsConfig.windStrength * 0.015;
            
            const windEffect = 
              Math.sin(time * 2 + originalX * 0.5 + originalY * 0.3) * windStrength +
              Math.cos(time * 1.5 + originalY * 0.5) * windStrength * 0.5;
            
            const distanceFromCenter = Math.sqrt(x * x + y * y);
            const edgeFactor = Math.min(distanceFromCenter / 2, 1);
            
            z += windEffect * edgeFactor;
          }

          positions.setXYZ(i, x, y, z);
        }
        
        geometry.attributes.position.needsUpdate = true;
        geometry.computeVertexNormals();

        // Rotate model based on wind when simulating
        if (isSimulating && foldProgress > 0.5) {
          mesh.rotation.z += physicsConfig.windStrength * 0.0003;
          mesh.rotation.y += physicsConfig.windStrength * 0.0002;
        }
      }

      // Animate air particles
      airParticlesRef.current.forEach((particle) => {
        particle.visible = isSimulating;
        
        if (isSimulating) {
          const windDirection = new THREE.Vector3(
            physicsConfig.windDirection?.x || 1,
            0,
            physicsConfig.windDirection?.z || 0
          ).normalize();

          particle.userData.velocity.add(
            windDirection.multiplyScalar(physicsConfig.windStrength * 0.0008)
          );

          particle.position.add(particle.userData.velocity);

          if (particle.position.length() > 18) {
            particle.position.set(
              (Math.random() - 0.5) * 12,
              (Math.random() - 0.5) * 8,
              (Math.random() - 0.5) * 12
            );
            particle.userData.velocity.set(
              (Math.random() - 0.5) * 0.02,
              (Math.random() - 0.5) * 0.02,
              (Math.random() - 0.5) * 0.02
            );
          }

          particle.userData.velocity.add(
            new THREE.Vector3(
              (Math.random() - 0.5) * 0.0008,
              (Math.random() - 0.5) * 0.0008,
              (Math.random() - 0.5) * 0.0008
            )
          );

          particle.userData.velocity.multiplyScalar(0.985);
        }
      });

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
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer.dispose();
    };
  }, [model, isSimulating, physicsConfig, foldState, currentFoldStep, creasePattern, onMeshCreated]);

  return (
    <div 
      ref={mountRef} 
      className="w-full h-full rounded-xl overflow-hidden bg-slate-950"
      style={{ minHeight: '500px' }}
    />
  );
}