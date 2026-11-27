import {useEffect, useRef} from 'react'
import * as THREE from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {AccentPreset, SemanticTone} from '../../types/portfolio'

export interface DomainNodeInfo {
  id: string
  label: string
  stack: string
  tone: SemanticTone
  detail: string
}

export const HERO_DOMAIN_NODES: DomainNodeInfo[] = [
  {
    id: 'frontend',
    label: 'Frontend Architecture',
    stack: 'React.js · JavaScript · CSS3',
    tone: 'cyan',
    detail: 'Modular UI systems, responsive grids & fluid motion.',
  },
  {
    id: 'backend',
    label: 'Backend Engineering',
    stack: 'Node.js · Express · JWT Auth',
    tone: 'violet',
    detail: 'Structured REST APIs & secure session workflows.',
  },
  {
    id: 'database',
    label: 'Database Systems',
    stack: 'MySQL · MongoDB · SQL',
    tone: 'emerald',
    detail: 'Normalized schemas & reliable data persistence.',
  },
  {
    id: 'design',
    label: 'UI/UX & Design',
    stack: 'Design Tokens · Prototyping',
    tone: 'rose',
    detail: 'Accessible theme palettes & human-centered flows.',
  },
  {
    id: 'ai',
    label: 'AI & LLM Integration',
    stack: 'OpenAI API · Prompt UX',
    tone: 'amber',
    detail: 'Real-time generative workflows & structured outputs.',
  },
  {
    id: 'interactive3d',
    label: '3D Web & Delivery',
    stack: 'Three.js · WebGL · Docker',
    tone: 'teal',
    detail: 'Interactive spatial UI & containerized deployment.',
  },
]

const TONE_HEX: Record<SemanticTone, number> = {
  cyan: 0x38bdf8,
  violet: 0xa78bfa,
  emerald: 0x34d399,
  rose: 0xfb7185,
  amber: 0xfbbf24,
  teal: 0x00e5c3,
}

const ACCENT_HEX: Record<
  AccentPreset,
  {primary: number; secondary: number; highlight: number}
> = {
  aqua: {primary: 0x00e5c3, secondary: 0x38bdf8, highlight: 0xa78bfa},
  cobalt: {primary: 0x3b82f6, secondary: 0x22d3ee, highlight: 0xa78bfa},
  amber: {primary: 0xfbbf24, secondary: 0xfb7185, highlight: 0x38bdf8},
  emerald: {primary: 0x34d399, secondary: 0xa3e635, highlight: 0x38bdf8},
}

interface HeroCanvasProps {
  isDarkMode: boolean
  accent: AccentPreset
  exploded: boolean
  wireframe: boolean
  resetTrigger: number
  selectedNodeId: string | null
  onSelectNode?: (node: DomainNodeInfo | null) => void
}

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!gl) return true
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER
    const gpu = String(gl.getParameter(param))
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu)
  } catch {
    return true
  }
}

export function HeroCanvas({
  isDarkMode,
  accent,
  exploded,
  wireframe,
  resetTrigger,
  selectedNodeId,
  onSelectNode,
}: HeroCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const propsRef = useRef({
    isDarkMode,
    accent,
    exploded,
    wireframe,
    selectedNodeId,
    onSelectNode,
  })
  propsRef.current = {
    isDarkMode,
    accent,
    exploded,
    wireframe,
    selectedNodeId,
    onSelectNode,
  }

  const sceneRefs = useRef<{
    scene?: THREE.Scene
    camera?: THREE.PerspectiveCamera
    controls?: OrbitControls
    primaryMat?: THREE.MeshStandardMaterial
    secondaryMat?: THREE.MeshStandardMaterial
    metalMat?: THREE.MeshPhysicalMaterial
    wireMat?: THREE.MeshBasicMaterial
    pointsMat?: THREE.PointsMaterial
    keyLight?: THREE.DirectionalLight
    rimLight?: THREE.DirectionalLight
    nodeMaterials?: THREE.MeshStandardMaterial[]
    resetCameraAnim?: boolean
  }>({})

  // Synchronize Theme + Accent Preset in real time
  useEffect(() => {
    const refs = sceneRefs.current
    if (!refs.scene) return

    const bgHex = isDarkMode ? 0x0f131d : 0xebf0f7
    const palette = ACCENT_HEX[accent]
    const metalHex = isDarkMode ? 0x1e263b : 0xcbd5e1

    refs.scene.background = new THREE.Color(bgHex)
    refs.scene.fog = new THREE.FogExp2(bgHex, 0.044)
    refs.primaryMat?.color.setHex(palette.primary)
    refs.primaryMat?.emissive.setHex(palette.primary)
    refs.secondaryMat?.color.setHex(palette.secondary)
    refs.wireMat?.color.setHex(palette.primary)
    refs.metalMat?.color.setHex(metalHex)
    refs.pointsMat?.color.setHex(isDarkMode ? 0x94a3b8 : 0x475569)
    refs.keyLight?.color.setHex(palette.secondary)
    refs.rimLight?.color.setHex(palette.primary)
  }, [isDarkMode, accent])

  // Synchronize Wireframe toggle
  useEffect(() => {
    const refs = sceneRefs.current
    if (refs.primaryMat) refs.primaryMat.wireframe = wireframe
    if (refs.secondaryMat) refs.secondaryMat.wireframe = wireframe
    if (refs.nodeMaterials) {
      for (let i = 0; i < refs.nodeMaterials.length; i += 1) {
        refs.nodeMaterials[i].wireframe = wireframe
      }
    }
  }, [wireframe])

  // Trigger camera reset
  useEffect(() => {
    if (resetTrigger > 0) {
      sceneRefs.current.resetCameraAnim = true
    }
  }, [resetTrigger])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return undefined

    const isSoftwareGl = detectSoftwareWebGL()
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const width = container.clientWidth || 540
    const height = container.clientHeight || 540

    const scene = new THREE.Scene()
    const initialBg = propsRef.current.isDarkMode ? 0x0f131d : 0xebf0f7
    scene.background = new THREE.Color(initialBg)
    scene.fog = new THREE.FogExp2(initialBg, 0.044)

    const getResponsiveCamZ = (w: number) => {
      if (w < 420) return 10.1
      if (w < 640) return 9.3
      return 8.6
    }

    const defaultCamPos = new THREE.Vector3(0, 0.3, getResponsiveCamZ(width))
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.copy(defaultCamPos)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      })
    } catch {
      return undefined
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    )
    renderer.setSize(width, height)
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.touchAction = 'pan-y'
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableZoom = false
    controls.enablePan = false
    controls.enableDamping = !isSoftwareGl
    controls.dampingFactor = 0.06
    controls.rotateSpeed = 0.72
    controls.autoRotate = false

    const pmremGenerator = new THREE.PMREMGenerator(renderer)
    const envTexture = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04,
    ).texture
    scene.environment = envTexture
    pmremGenerator.dispose()

    const initialPalette = ACCENT_HEX[propsRef.current.accent]
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x080a10, 1.05)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight(initialPalette.secondary, 1.8)
    keyLight.position.set(5, 6, 5)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(initialPalette.primary, 1.6)
    rimLight.position.set(-5, -3, -4)
    scene.add(rimLight)

    const sculptureGroup = new THREE.Group()
    sculptureGroup.position.set(0, 0.14, 0)
    scene.add(sculptureGroup)

    const metalMat = new THREE.MeshPhysicalMaterial({
      color: propsRef.current.isDarkMode ? 0x1e263b : 0xcbd5e1,
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    })

    const primaryMat = new THREE.MeshStandardMaterial({
      color: initialPalette.primary,
      emissive: initialPalette.primary,
      emissiveIntensity: 0.36,
      metalness: 0.6,
      roughness: 0.2,
      wireframe: propsRef.current.wireframe,
    })

    const secondaryMat = new THREE.MeshStandardMaterial({
      color: initialPalette.secondary,
      metalness: 0.72,
      roughness: 0.25,
      wireframe: propsRef.current.wireframe,
    })

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.05,
      roughness: 0.07,
      transmission: isSoftwareGl ? 0 : 0.84,
      transparent: true,
      opacity: isSoftwareGl ? 0.32 : 1,
      ior: 1.52,
      thickness: 1.2,
      clearcoat: 1.0,
    })

    const wireMat = new THREE.MeshBasicMaterial({
      color: initialPalette.primary,
      wireframe: true,
      transparent: true,
      opacity: 0.26,
    })

    // 1. Central Interactive Geometric Centerpiece (Optical Octahedron + Inner Faceted Core + Geodesic Cage)
    const coreGeo = new THREE.OctahedronGeometry(1.14, 0)
    const coreMesh = new THREE.Mesh(coreGeo, glassMat)
    sculptureGroup.add(coreMesh)

    const innerGeo = new THREE.IcosahedronGeometry(0.65, 0)
    const innerMesh = new THREE.Mesh(innerGeo, primaryMat)
    sculptureGroup.add(innerMesh)

    const wireGeo = new THREE.IcosahedronGeometry(1.46, 1)
    const wireMesh = new THREE.Mesh(wireGeo, wireMat)
    sculptureGroup.add(wireMesh)

    // 2. Three Precision Gimbal Rings
    const ring1Geo = new THREE.TorusGeometry(2.0, 0.036, 18, 96)
    const ring1 = new THREE.Mesh(ring1Geo, metalMat)
    ring1.rotation.x = Math.PI * 0.36
    sculptureGroup.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(2.55, 0.028, 16, 96)
    const ring2 = new THREE.Mesh(ring2Geo, secondaryMat)
    ring2.rotation.y = Math.PI * 0.3
    ring2.rotation.x = -Math.PI * 0.2
    sculptureGroup.add(ring2)

    const ring3Geo = new THREE.TorusGeometry(3.06, 0.02, 14, 100)
    const ring3 = new THREE.Mesh(ring3Geo, primaryMat)
    ring3.rotation.x = Math.PI * 0.45
    ring3.rotation.z = Math.PI * 0.22
    sculptureGroup.add(ring3)

    // 3. Six Color-Coded Interactive Domain Monoliths (Raycastable)
    const monolithGeo = new THREE.OctahedronGeometry(0.28, 0)
    const monolithHaloGeo = new THREE.TorusGeometry(0.39, 0.022, 12, 48)
    const nodeMeshes: THREE.Mesh[] = []
    const nodeGroups: {
      group: THREE.Group
      halo: THREE.Mesh
      mat: THREE.MeshStandardMaterial
      info: DomainNodeInfo
      angle: number
      baseRadius: number
      yAmp: number
    }[] = []
    const nodeMaterials: THREE.MeshStandardMaterial[] = []

    HERO_DOMAIN_NODES.forEach((info, i) => {
      const hex = TONE_HEX[info.tone]
      const mat = new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.42,
        metalness: 0.45,
        roughness: 0.22,
        wireframe: propsRef.current.wireframe,
      })
      nodeMaterials.push(mat)

      const nodeGroup = new THREE.Group()
      const crystal = new THREE.Mesh(monolithGeo, mat)
      crystal.userData = {domainId: info.id}
      nodeMeshes.push(crystal)

      const halo = new THREE.Mesh(monolithHaloGeo, metalMat)
      halo.rotation.x = Math.PI * 0.35

      nodeGroup.add(crystal)
      nodeGroup.add(halo)
      sculptureGroup.add(nodeGroup)

      nodeGroups.push({
        group: nodeGroup,
        halo,
        mat,
        info,
        angle: (i / HERO_DOMAIN_NODES.length) * Math.PI * 2,
        baseRadius: i % 2 === 0 ? 2.25 : 2.75,
        yAmp: ((i % 3) - 1) * 0.52,
      })
    })

    // 4. Instanced Ambient Micro-Nodes
    const satGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11)
    const satCount = 14
    const satInstanced = new THREE.InstancedMesh(satGeo, secondaryMat, satCount)
    satInstanced.frustumCulled = false
    const dummy = new THREE.Object3D()
    const satConfigs = Array.from({length: satCount}, (_, i) => ({
      phase: (i / satCount) * Math.PI * 2,
      radius: 1.9 + (i % 3) * 0.52,
      speed: 0.18 + (i % 3) * 0.05,
      yOffset: ((i % 5) - 2) * 0.22,
    }))
    sculptureGroup.add(satInstanced)

    // 5. Spatial Particle Constellation
    const particleCount = 100
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 14
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5
    }
    const pointsGeo = new THREE.BufferGeometry()
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const pointsMat = new THREE.PointsMaterial({
      color: propsRef.current.isDarkMode ? 0x94a3b8 : 0x475569,
      size: 0.042,
      transparent: true,
      opacity: 0.6,
    })
    const particles = new THREE.Points(pointsGeo, pointsMat)
    scene.add(particles)

    sceneRefs.current = {
      scene,
      camera,
      controls,
      primaryMat,
      secondaryMat,
      metalMat,
      wireMat,
      pointsMat,
      keyLight,
      rimLight,
      nodeMaterials,
      resetCameraAnim: false,
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera)
    }

    // Mouse-reactive parallax + Raycaster interaction
    const raycaster = new THREE.Raycaster()
    const pointerNdc = new THREE.Vector2(99, 99)
    const cursorParallax = {x: 0, y: 0}
    let hoveredDomainId: string | null = null
    let pointerDownPos = {x: 0, y: 0}
    let isDragging = false

    const handleGlobalPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return
      const nx = (e.clientX / (window.innerWidth || 1)) * 2 - 1
      const ny = -((e.clientY / (window.innerHeight || 1)) * 2 - 1)
      cursorParallax.x = THREE.MathUtils.clamp(nx, -1, 1)
      cursorParallax.y = THREE.MathUtils.clamp(ny, -1, 1)
    }
    window.addEventListener('pointermove', handleGlobalPointerMove, {
      passive: true,
    })

    const updateRaycaster = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointerNdc, camera)
      const hits = raycaster.intersectObjects(nodeMeshes, false)
      const nextId =
        hits.length > 0 ? (hits[0].object.userData.domainId as string) : null
      hoveredDomainId = nextId
      let nextCursor = 'grab'
      if (nextId) {
        nextCursor = 'pointer'
      } else if (isDragging) {
        nextCursor = 'grabbing'
      }
      renderer.domElement.style.cursor = nextCursor
    }

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true
      pointerDownPos = {x: e.clientX, y: e.clientY}
      sceneRefs.current.resetCameraAnim = false
    }

    const handlePointerMove = (e: PointerEvent) => {
      updateRaycaster(e.clientX, e.clientY)
    }

    const handlePointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x
      const dy = e.clientY - pointerDownPos.y
      const moved = Math.hypot(dx, dy)
      isDragging = false

      if (moved < 6) {
        updateRaycaster(e.clientX, e.clientY)
        if (hoveredDomainId) {
          const found =
            HERO_DOMAIN_NODES.find(n => n.id === hoveredDomainId) || null
          propsRef.current.onSelectNode?.(found)
        }
      }
      renderer.domElement.style.cursor = hoveredDomainId ? 'pointer' : 'grab'
    }

    const handlePointerLeave = () => {
      isDragging = false
      hoveredDomainId = null
      renderer.domElement.style.cursor = 'grab'
    }

    renderer.domElement.addEventListener('pointerdown', handlePointerDown)
    renderer.domElement.addEventListener('pointermove', handlePointerMove)
    renderer.domElement.addEventListener('pointerup', handlePointerUp)
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave)

    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || 540
      const h = container.clientHeight || 540
      camera.aspect = w / h
      defaultCamPos.z = getResponsiveCamZ(w)
      if (!isDragging && !sceneRefs.current.resetCameraAnim) {
        camera.position.z = defaultCamPos.z
      }
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    let resizeObserver: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize)
      resizeObserver.observe(container)
    }

    const clock = new THREE.Clock()
    let frameId = 0
    let disposed = false
    let explodeFactor = 0
    let spinAngle = 0
    const zeroVec = new THREE.Vector3(0, 0, 0)

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80)
        return
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
      gl.flush()
      const poll = () => {
        if (disposed) return
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS)
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8)
        } else {
          if (sync) gl.deleteSync(sync)
          frameId = window.setTimeout(cb, 80)
        }
      }
      frameId = window.setTimeout(poll, 8)
    }

    const tick = () => {
      if (disposed) return
      const delta = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.getElapsedTime()

      // Smooth Exploded-View interpolation
      const targetExplode = propsRef.current.exploded ? 1 : 0
      explodeFactor = THREE.MathUtils.damp(explodeFactor, targetExplode, 5, delta)

      // Smooth camera reset
      if (sceneRefs.current.resetCameraAnim) {
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          defaultCamPos.x,
          5,
          delta,
        )
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          defaultCamPos.y,
          5,
          delta,
        )
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          defaultCamPos.z,
          5,
          delta,
        )
        controls.target.lerp(zeroVec, 0.15)
        if (camera.position.distanceTo(defaultCamPos) < 0.03) {
          camera.position.copy(defaultCamPos)
          controls.target.copy(zeroVec)
          sceneRefs.current.resetCameraAnim = false
        }
      }

      controls.update()

      // Continuous mouse-reactive geometric tilt + subtle ambient spin
      if (!isDragging && !reducedMotion) {
        spinAngle += delta * 0.11
      }
      const targetRotY = spinAngle + cursorParallax.x * 0.55
      const targetRotX = -cursorParallax.y * 0.34
      const targetRotZ = -cursorParallax.x * 0.12

      sculptureGroup.rotation.y = THREE.MathUtils.damp(
        sculptureGroup.rotation.y,
        targetRotY,
        4.5,
        delta,
      )
      sculptureGroup.rotation.x = THREE.MathUtils.damp(
        sculptureGroup.rotation.x,
        targetRotX,
        4.5,
        delta,
      )
      sculptureGroup.rotation.z = THREE.MathUtils.damp(
        sculptureGroup.rotation.z,
        targetRotZ,
        4.5,
        delta,
      )
      sculptureGroup.position.x = THREE.MathUtils.damp(
        sculptureGroup.position.x,
        cursorParallax.x * 0.18,
        4,
        delta,
      )
      sculptureGroup.position.y = THREE.MathUtils.damp(
        sculptureGroup.position.y,
        0.14 + cursorParallax.y * 0.14,
        4,
        delta,
      )

      // Dynamic light parallax following pointer
      keyLight.position.x = THREE.MathUtils.damp(
        keyLight.position.x,
        5 + cursorParallax.x * 2.5,
        4,
        delta,
      )
      keyLight.position.y = THREE.MathUtils.damp(
        keyLight.position.y,
        6 + cursorParallax.y * 2.5,
        4,
        delta,
      )

      const wireScale = 1 + explodeFactor * 0.28
      wireMesh.scale.setScalar(wireScale)
      ring1.scale.setScalar(1 + explodeFactor * 0.15)
      ring2.scale.setScalar(1 + explodeFactor * 0.22)
      ring3.scale.setScalar(1 + explodeFactor * 0.28)

      if (!reducedMotion) {
        coreMesh.rotation.y += delta * 0.28
        coreMesh.rotation.x += delta * 0.15
        innerMesh.rotation.y -= delta * 0.42
        wireMesh.rotation.z += delta * 0.1

        ring1.rotation.z += delta * 0.2
        ring2.rotation.x -= delta * 0.14
        ring3.rotation.y += delta * 0.22
      }

      // Orbiting Color-Coded Domain Monoliths
      const activeId = hoveredDomainId || propsRef.current.selectedNodeId
      for (let i = 0; i < nodeGroups.length; i += 1) {
        const item = nodeGroups[i]
        const theta = item.angle + (reducedMotion ? 0 : elapsed * 0.18)
        const r = item.baseRadius + explodeFactor * 0.65
        const y =
          item.yAmp +
          (reducedMotion ? 0 : Math.sin(elapsed * 1.1 + item.angle) * 0.24)
        item.group.position.set(Math.cos(theta) * r, y, Math.sin(theta) * r)
        item.group.rotation.y = -theta + (reducedMotion ? 0 : elapsed * 0.5)
        if (!reducedMotion) {
          item.halo.rotation.z += delta * 0.9
        }

        const isHighlighted = activeId === item.info.id
        const targetScale = isHighlighted ? 1.42 : 1.0
        const nextScale = THREE.MathUtils.damp(
          item.group.scale.x,
          targetScale,
          8,
          delta,
        )
        item.group.scale.setScalar(nextScale)
        item.mat.emissiveIntensity = THREE.MathUtils.damp(
          item.mat.emissiveIntensity,
          isHighlighted ? 0.95 : 0.42,
          8,
          delta,
        )
      }

      // Instanced micro-nodes
      for (let i = 0; i < satCount; i += 1) {
        const cfg = satConfigs[i]
        const theta = cfg.phase + (reducedMotion ? 0 : elapsed * cfg.speed)
        const r = cfg.radius + explodeFactor * 0.45
        dummy.position.set(
          Math.cos(theta) * r,
          cfg.yOffset +
            (reducedMotion ? 0 : Math.sin(elapsed + cfg.phase) * 0.14),
          Math.sin(theta) * r,
        )
        dummy.rotation.x = theta
        dummy.rotation.y = theta * 0.7
        const s = 0.8 + (reducedMotion ? 0 : Math.sin(elapsed * 2 + cfg.phase) * 0.2)
        dummy.scale.set(s, s, s)
        dummy.updateMatrix()
        satInstanced.setMatrixAt(i, dummy.matrix)
      }
      satInstanced.instanceMatrix.needsUpdate = true

      if (!reducedMotion) {
        particles.rotation.y = elapsed * 0.02 + cursorParallax.x * 0.08
      }

      renderer.render(scene, camera)

      if (isSoftwareGl) {
        afterDraw(tick)
      } else {
        frameId = window.requestAnimationFrame(tick)
      }
    }

    tick()

    return () => {
      disposed = true
      window.cancelAnimationFrame(frameId)
      window.clearTimeout(frameId)
      window.removeEventListener('pointermove', handleGlobalPointerMove)
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown)
      renderer.domElement.removeEventListener('pointermove', handlePointerMove)
      renderer.domElement.removeEventListener('pointerup', handlePointerUp)
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('resize', handleResize)
      resizeObserver?.disconnect()

      controls.dispose()
      coreGeo.dispose()
      innerGeo.dispose()
      wireGeo.dispose()
      ring1Geo.dispose()
      ring2Geo.dispose()
      ring3Geo.dispose()
      monolithGeo.dispose()
      monolithHaloGeo.dispose()
      satGeo.dispose()
      pointsGeo.dispose()

      metalMat.dispose()
      primaryMat.dispose()
      secondaryMat.dispose()
      glassMat.dispose()
      wireMat.dispose()
      pointsMat.dispose()
      nodeMaterials.forEach(m => m.dispose())
      envTexture.dispose()

      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="hero-webgl-mount"
      aria-label="Interactive 3D engineering sculpture — move mouse to tilt, drag to orbit, or click orbiting nodes to inspect"
    />
  )
}
