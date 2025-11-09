import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function Canvas3D({
  model,
  customModelData,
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
    scene.background = new THREE.Color(0x020817);
    scene.fog = new THREE.Fog(0x020817, 20, 80);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      60,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(6, 4, 6);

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

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.position.set(8, 12, 8);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.left = -10;
    directionalLight.shadow.camera.right = 10;
    directionalLight.shadow.camera.top = 10;
    directionalLight.shadow.camera.bottom = -10;
    scene.add(directionalLight);

    const blueLight = new THREE.PointLight(0x3B82F6, 1.5, 25);
    blueLight.position.set(-6, 4, -6);
    scene.add(blueLight);

    const cyanLight = new THREE.PointLight(0x06B6D4, 1.2, 20);
    cyanLight.position.set(6, 3, 6);
    scene.add(cyanLight);

    // Grid
    const gridHelper = new THREE.GridHelper(30, 30, 0x3B82F6, 0x1E293B);
    gridHelper.material.opacity = 0.2;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // Create paper mesh with higher resolution for better deformation
    const createPaperMesh = () => {
      const geometry = new THREE.PlaneGeometry(4, 4, 60, 60); // Higher resolution
      const originalPositions = geometry.attributes.position.array.slice();
      geometry.userData.originalPositions = originalPositions;

      // Initialize velocities for each vertex
      const vertexCount = geometry.attributes.position.count;
      velocitiesRef.current = new Array(vertexCount).fill(0).map(() => new THREE.Vector3(0, 0, 0));

      const material = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.1,
        roughness: 0.4,
        transmission: 0,
        side: THREE.DoubleSide,
        flatShading: false,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.rotation.x = -Math.PI / 4;

      scene.add(mesh);
      meshRef.current = mesh;

      if (onMeshCreated) onMeshCreated(mesh);

      // Add fold line visualization for custom models
      if (customModelData && customModelData.foldLines) {
        customModelData.foldLines.forEach((foldLine, index) => {
          // Convert 2D canvas coordinates to 3D mesh coordinates
          const paperWidth = customModelData.paperSize?.width || 400;
          const paperHeight = customModelData.paperSize?.height || 400;
          
          // Normalize coordinates from canvas space to mesh space (-2 to 2 for a 4x4 plane)
          const startX = ((foldLine.start.x / paperWidth) - 0.5) * 4;
          const startY = -((foldLine.start.y / paperHeight) - 0.5) * 4; // Invert Y
          const endX = ((foldLine.end.x / paperWidth) - 0.5) * 4;
          const endY = -((foldLine.end.y / paperHeight) - 0.5) * 4; // Invert Y

          // Create line geometry
          const points = [
            new THREE.Vector3(startX, startY, 0.01), // Slightly above mesh
            new THREE.Vector3(endX, endY, 0.01),
          ];
          const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
          
          // Color based on fold type
          const lineColor = foldLine.type === 'valley' ? 0x06B6D4 : 0xF59E0B;
          const lineMaterial = new THREE.LineDashedMaterial({
            color: lineColor,
            linewidth: 2,
            dashSize: 0.1,
            gapSize: foldLine.type === 'valley' ? 0.1 : 0.05,
          });
          
          const line = new THREE.Line(lineGeometry, lineMaterial);
          line.computeLineDistances(); // Required for dashed lines
          mesh.add(line); // Add as child so it follows mesh transformations
        });
      }
    };

    createPaperMesh();

    // Create MORE VISIBLE air particles with bright colors
    const createAirParticles = () => {
      const particleCount = 400;
      const particles = [];

      for (let i = 0; i < particleCount; i++) {
        // Create larger, more visible particles
        const geometry = new THREE.SphereGeometry(0.03, 8, 8);
        
        // Bright, highly visible colors
        const colorChoice = Math.random();
        let particleColor;
        if (colorChoice < 0.33) {
          particleColor = new THREE.Color(0x00ffff); // Bright cyan
        } else if (colorChoice < 0.66) {
          particleColor = new THREE.Color(0xffffff); // White
        } else {
          particleColor = new THREE.Color(0x60a5fa); // Light blue
        }

        const material = new THREE.MeshBasicMaterial({
          color: particleColor,
          transparent: true,
          opacity: 0.7, // More opaque
        });
        const particle = new THREE.Mesh(geometry, material);

        particle.position.set(
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 15
        );

        particle.userData.velocity = new THREE.Vector3(
          (Math.random() - 0.5) * 0.03,
          (Math.random() - 0.5) * 0.03,
          (Math.random() - 0.5) * 0.03
        );

        particle.visible = isSimulating;
        scene.add(particle);
        particles.push(particle);
      }

      return particles;
    };

    airParticlesRef.current = createAirParticles();

    // Animation loop with REAL PHYSICS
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

        // Apply folding logic
        for (let i = 0; i < positions.count; i++) {
          const originalX = originalPositions[i * 3];
          const originalY = originalPositions[i * 3 + 1];
          const originalZ = originalPositions[i * 3 + 2];

          let x = originalX;
          let y = originalY;
          let z = originalZ;

          // CUSTOM MODEL FOLDING - Simplified and fixed fold line application
          if (model === 'custom' && customModelData && customModelData.foldLines && currentFoldStep >= 0) {
            // Get the current fold line for this step
            const currentFold = customModelData.foldLines[currentFoldStep];
            
            if (currentFold) {
              // Convert 2D fold line to 3D mesh coordinates
              const paperWidth = customModelData.paperSize?.width || 400;
              const paperHeight = customModelData.paperSize?.height || 400;
              
              // Map from canvas pixels to mesh coordinates (-2 to 2 for a 4x4 plane)
              const fx1 = ((currentFold.start.x / paperWidth) - 0.5) * 4;
              const fy1 = -((currentFold.start.y / paperHeight) - 0.5) * 4; // Flip Y
              const fx2 = ((currentFold.end.x / paperWidth) - 0.5) * 4;
              const fy2 = -((currentFold.end.y / paperHeight) - 0.5) * 4; // Flip Y

              // Calculate fold line vector
              const lineDx = fx2 - fx1;
              const lineDy = fy2 - fy1;
              const lineLength = Math.sqrt(lineDx * lineDx + lineDy * lineDy);
              
              if (lineLength >= 0.01) {
                // Normalized fold line direction
                const lineNx = lineDx / lineLength;
                const lineNy = lineDy / lineLength;

                // Perpendicular to fold line (normal vector pointing to the "right" of the line)
                const perpNx = -lineNy;
                const perpNy = lineNx;

                // Vector from fold line start to vertex
                const toVertexX = x - fx1;
                const toVertexY = y - fy1;

                // Signed distance from vertex to fold line
                // Positive = right side of line, Negative = left side
                const signedDistance = toVertexX * perpNx + toVertexY * perpNy;

                // Determine which side should fold
                // For valley folds: fold the right side (positive distance) down
                // For mountain folds: fold the right side (positive distance) up
                const threshold = 0.02; // Small threshold to avoid folding the line itself
                const shouldFold = Math.abs(signedDistance) > threshold && signedDistance > 0;

                if (shouldFold) {
                  // Calculate fold intensity based on manual fold angle (0-180)
                  const foldIntensity = Math.min(foldProgress, 1); // 0 to 1
                  const maxFoldAngle = Math.PI; // 180 degrees
                  const currentFoldAngle = foldIntensity * maxFoldAngle;

                  // Project vertex onto fold line to find closest point
                  const dotProduct = toVertexX * lineNx + toVertexY * lineNy;
                  const clampedDot = Math.max(0, Math.min(lineLength, dotProduct));

                  // Closest point on fold line
                  const foldPointX = fx1 + lineNx * clampedDot;
                  const foldPointY = fy1 + lineNy * clampedDot;

                  // Distance from fold line (always positive)
                  const distFromLine = Math.abs(signedDistance);

                  // Apply rotation around the fold line
                  const cosAngle = Math.cos(currentFoldAngle);
                  const sinAngle = Math.sin(currentFoldAngle);

                  // Direction: valley folds go down (-z), mountain folds go up (+z)
                  const zDirection = currentFold.type === 'valley' ? -1 : 1;

                  // Calculate new position after folding
                  const newDistFromLine = distFromLine * cosAngle;
                  const zLift = distFromLine * sinAngle * zDirection;

                  // Update vertex position
                  x = foldPointX + perpNx * newDistFromLine;
                  y = foldPointY + perpNy * newDistFromLine;
                  z += zLift;
                }
              }
            }
          }

          // Paper airplane folding logic
          if (model === 'paper_airplane' && foldProgress > 0) {
            // Step 1: Center fold
            if (currentFoldStep >= 0) {
              if (x > 0.02) {
                const foldIntensity = Math.min(foldProgress * 1.5, 1);
                const angleRad = foldIntensity * Math.PI;
                const distance = x;
                x = distance * Math.cos(angleRad);
                z = originalZ + distance * Math.sin(angleRad);
              }
            }

            // Step 2: Nose folds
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

            // Step 3: Wing folds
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

          // REAL PHYSICS SIMULATION - Apply wind and gravity forces
          if (isSimulating && foldProgress > 0.2) {
            const time = Date.now() * 0.001;
            
            // Wind direction and strength
            const windDir = new THREE.Vector3(
              physicsConfig.windDirection?.x || 1,
              0,
              physicsConfig.windDirection?.z || 0
            ).normalize();
            
            const windStrength = physicsConfig.windStrength * 0.008;
            const gravity = physicsConfig.gravity * 0.0005;
            const airDensity = physicsConfig.airDensity;
            const stiffness = physicsConfig.paperStiffness;

            // Get current velocity for this vertex
            const velocity = velocitiesRef.current[i];

            // Calculate distance from center for edge weighting
            const distanceFromCenter = Math.sqrt(x * x + y * y);
            const edgeFactor = Math.min(distanceFromCenter / 2.5, 1);

            // Wind force - stronger at edges, with turbulence
            const turbulence = Math.sin(time * 3 + x * 2 + y * 2) * 0.3 + 
                               Math.cos(time * 2 + x * 3) * 0.2;
            const windForce = windDir.clone()
              .multiplyScalar((windStrength + turbulence * windStrength) * edgeFactor);

            // Gravity force
            const gravityForce = new THREE.Vector3(0, -gravity, 0);

            // Air resistance (opposes velocity)
            const airResistance = velocity.clone()
              .multiplyScalar(-0.02 * airDensity);

            // Apply all forces to velocity
            velocity.add(windForce);
            velocity.add(gravityForce);
            velocity.add(airResistance);

            // Damping based on stiffness
            velocity.multiplyScalar(0.98 - (stiffness * 0.08));

            // Add wave-like motion for cloth effect
            const waveMotion = Math.sin(time * 2 + x + y) * 0.002 * windStrength * edgeFactor;
            velocity.z += waveMotion;

            // Apply velocity to position (VISIBLE DEFORMATION!)
            z += velocity.z;
            y += velocity.y * 0.5; // Reduced Y movement to keep shape
            x += velocity.x * 0.3;

            // Store updated velocity
            velocitiesRef.current[i] = velocity;
          }

          positions.setXYZ(i, x, y, z);
        }

        geometry.attributes.position.needsUpdate = true;
        geometry.computeVertexNormals();

        // Rotate entire mesh based on wind when simulating
        if (isSimulating && foldProgress > 0.5) {
          mesh.rotation.z += physicsConfig.windStrength * 0.0002;
          mesh.rotation.y += physicsConfig.windStrength * 0.0001;
          
          // Slight position movement for flying effect
          const flyTime = Date.now() * 0.0005;
          mesh.position.y = Math.sin(flyTime) * 0.2;
          mesh.position.x += physicsConfig.windDirection?.x * physicsConfig.windStrength * 0.0003;
          mesh.position.z += physicsConfig.windDirection?.z * physicsConfig.windStrength * 0.0003;
        }
      }

      // Animate BRIGHT, VISIBLE air particles
      airParticlesRef.current.forEach((particle) => {
        particle.visible = isSimulating;

        if (isSimulating) {
          const windDirection = new THREE.Vector3(
            physicsConfig.windDirection?.x || 1,
            0,
            physicsConfig.windDirection?.z || 0
          ).normalize();

          // Apply wind force to particles
          particle.userData.velocity.add(
            windDirection.multiplyScalar(physicsConfig.windStrength * 0.0015)
          );

          particle.position.add(particle.userData.velocity);

          // Respawn particles that go too far
          if (particle.position.length() > 20) {
            particle.position.set(
              (Math.random() - 0.5) * 15,
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 15
            );
            particle.userData.velocity.set(
              (Math.random() - 0.5) * 0.03,
              (Math.random() - 0.5) * 0.03,
              (Math.random() - 0.5) * 0.03
            );
          }

          // Add slight random motion for organic look
          particle.userData.velocity.add(
            new THREE.Vector3(
              (Math.random() - 0.5) * 0.001,
              (Math.random() - 0.5) * 0.001,
              (Math.random() - 0.5) * 0.001
            )
          );

          // Damping
          particle.userData.velocity.multiplyScalar(0.99);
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
        try {
          mountRef.current.removeChild(renderer.domElement);
        } catch (e) {
          // Element already removed
        }
      }
      scene.clear();
      renderer.dispose();
    };
  }, [model, customModelData, isSimulating, physicsConfig, foldState, currentFoldStep, creasePattern, onMeshCreated]);

  return (
    <div
      ref={mountRef}
      className="w-full h-full rounded-xl overflow-hidden bg-slate-950"
      style={{ minHeight: '500px' }}
    />
  );
}
