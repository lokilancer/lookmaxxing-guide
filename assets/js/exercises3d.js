import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Simple stick-figure builder
function createHuman() {
  const group = new THREE.Group();

  const mat = new THREE.MeshStandardMaterial({
    color: 0x22c55e, metalness: 0.3, roughness: 0.5,
    emissive: 0x22c55e, emissiveIntensity: 0.15
  });
  const headMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8, metalness: 0.4, roughness: 0.4
  });

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), headMat);
  head.position.y = 1.6;
  group.add(head);

  // Torso
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.5, 8, 12), mat);
  torso.position.y = 1.1;
  group.add(torso);

  // Shoulder bar
  const shoulders = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.42, 8, 12), mat);
  shoulders.position.y = 1.4;
  shoulders.rotation.z = Math.PI / 2;
  group.add(shoulders);

  // Arms (pivot at shoulder)
  const armL = new THREE.Group();
  const armLMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.45, 6, 10), mat);
  armLMesh.position.y = -0.3;
  armL.add(armLMesh);
  armL.position.set(-0.28, 1.4, 0);
  group.add(armL);

  const armR = new THREE.Group();
  const armRMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.45, 6, 10), mat);
  armRMesh.position.y = -0.3;
  armR.add(armRMesh);
  armR.position.set(0.28, 1.4, 0);
  group.add(armR);

  // Legs (pivot at hip)
  const legL = new THREE.Group();
  const legLMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.55, 6, 10), mat);
  legLMesh.position.y = -0.35;
  legL.add(legLMesh);
  legL.position.set(-0.12, 0.6, 0);
  group.add(legL);

  const legR = new THREE.Group();
  const legRMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.55, 6, 10), mat);
  legRMesh.position.y = -0.35;
  legR.add(legRMesh);
  legR.position.set(0.12, 0.6, 0);
  group.add(legR);

  return { group, armL, armR, legL, legR, head, torso };
}

// Exercise animation definitions
const animations = {
  squat(t, h) {
    const phase = (Math.sin(t * 2) + 1) / 2; // 0..1
    const depth = phase * 0.5;
    h.group.position.y = -depth;
    h.legL.rotation.x = -depth * 1.6;
    h.legR.rotation.x = -depth * 1.6;
    h.armL.rotation.x = -Math.PI / 2 + depth * 1.2;
    h.armR.rotation.x = -Math.PI / 2 + depth * 1.2;
    h.torso.rotation.x = depth * 0.3;
  },
  pushup(t, h) {
    const phase = (Math.sin(t * 2.5) + 1) / 2;
    h.group.rotation.x = -Math.PI / 2;
    h.group.position.y = 0.8 - phase * 0.25;
    h.armL.rotation.x = -phase * 1.2;
    h.armR.rotation.x = -phase * 1.2;
  },
  plank(t, h) {
    h.group.rotation.x = -Math.PI / 2;
    h.group.position.y = 0.7;
    const pulse = 1 + Math.sin(t * 3) * 0.02;
    h.torso.scale.setScalar(pulse);
  },
  deadlift(t, h) {
    const phase = (Math.sin(t * 2) + 1) / 2;
    h.group.position.y = -phase * 0.3;
    h.torso.rotation.x = phase * 0.7;
    h.armL.rotation.x = phase * 0.7;
    h.armR.rotation.x = phase * 0.7;
    h.legL.rotation.x = -phase * 0.4;
    h.legR.rotation.x = -phase * 0.4;
  },
  row(t, h) {
    const phase = (Math.sin(t * 2.5) + 1) / 2;
    h.torso.rotation.x = 0.6; // hinged forward
    h.armL.rotation.x = -phase * 1.2;
    h.armR.rotation.x = -phase * 1.2;
    h.group.position.y = -0.2;
  },
  ohp(t, h) {
    const phase = (Math.sin(t * 2) + 1) / 2;
    h.armL.rotation.x = -Math.PI / 2 - phase * 0.9;
    h.armR.rotation.x = -Math.PI / 2 - phase * 0.9;
  },
  pullup(t, h) {
    const phase = (Math.sin(t * 2) + 1) / 2;
    h.group.position.y = 0.9 - phase * 0.5;
    h.armL.rotation.x = -phase * 2;
    h.armR.rotation.x = -phase * 2;
  }
};

// Mount a canvas
function mountCanvas(canvas, type) {
  const scene = new THREE.Scene();
  scene.background = null;

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(2.6, 1.8, 3.2);
  camera.lookAt(0, 1, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;

  // Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambient);
  const key = new THREE.DirectionalLight(0xffffff, 1.2);
  key.position.set(3, 5, 4);
  key.castShadow = true;
  scene.add(key);
  const rim = new THREE.PointLight(0x22c55e, 1.5, 10);
  rim.position.set(-3, 2, -3);
  scene.add(rim);
  const rim2 = new THREE.PointLight(0x38bdf8, 1.2, 10);
  rim2.position.set(3, 2, -3);
  scene.add(rim2);

  // Ground plane (faint)
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(2.5, 32),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 1, transparent: true, opacity: 0.4 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.05;
  ground.receiveShadow = true;
  scene.add(ground);

  const human = createHuman();
  scene.add(human.group);

  // OrbitControls (drag to rotate)
  const controls = new OrbitControls(camera, canvas);
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.0;
  controls.target.set(0, 1, 0);
  controls.minPolarAngle = Math.PI * 0.25;
  controls.maxPolarAngle = Math.PI * 0.75;

  const clock = new THREE.Clock();
  const animFn = animations[type] || (() => {});

  function resize() {
    const rect = canvas.getBoundingClientRect();
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  function loop() {
    const t = clock.getElapsedTime();
    animFn(t, human);
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }
  loop();
}

// Mount all canvases on the page
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('canvas[data-exercise]').forEach(canvas => {
    mountCanvas(canvas, canvas.dataset.exercise);
  });
});
