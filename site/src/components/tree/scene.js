// Draws the tree with three.js. Everything here is presentation: positions come from lib/treeLayout.js,
// the camera pose comes from lib/descent.js. three.js is imported lazily so the page shows first.
import { cameraAt } from '../../lib/descent.js';
import { mulberry32 } from '../../lib/treeLayout.js';

export const qualityTier = () => {
  if (typeof matchMedia !== 'undefined' && matchMedia('(max-width: 720px)').matches) return 'low';
  return typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4 ? 'low' : 'high';
};

const BG = 0x070b16;

export async function createScene(canvas, layout, opts = {}) {
  const THREE = await import('three');
  const tier = opts.tier || qualityTier();
  const high = tier === 'high';

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: high, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, high ? 2 : 1.25));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.Fog(BG, 24, 70);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);

  scene.add(new THREE.HemisphereLight(0xbfd4ff, 0x1a1020, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(8, 20, 12);
  scene.add(sun);
  const glow = new THREE.PointLight(new THREE.Color(opts.accent || '#f96332'), 60, 40);
  glow.position.set(0, 3, 4);
  scene.add(glow);

  const bark = new THREE.MeshStandardMaterial({ color: 0x5b3d26, roughness: 0.95 });
  const segs = high ? 24 : 10;
  const radial = high ? 10 : 6;
  const disposables = [bark];

  // Trunk: a tapered cylinder from below the ground (y -2) to the canopy (y 10).
  const trunkGeo = new THREE.CylinderGeometry(0.55, 1.1, 12, radial * 2, 1);
  const trunk = new THREE.Mesh(trunkGeo, bark);
  trunk.position.y = 4;
  scene.add(trunk);
  disposables.push(trunkGeo);

  const tube = (points, radius) => {
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), segs, radius, radial, false);
    disposables.push(geo);
    const mesh = new THREE.Mesh(geo, bark);
    scene.add(mesh);
    return mesh;
  };

  // Canopy branches, one per day with classes.
  for (const b of layout.canopy.branches) {
    const mid = [b.to[0] * 0.5, b.from[1] + (b.to[1] - b.from[1]) * 0.35 + 0.6, b.to[2] * 0.5];
    tube([b.from, mid, b.to], 0.2);
  }

  // Decorative roots, used until the course roots are drawn (they replace these).
  const rand = mulberry32(7);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + rand();
    const r = 6 + rand() * 3;
    tube([[0, -1.8, 0], [Math.cos(a) * r * 0.4, -3.5 - rand(), Math.sin(a) * r * 0.4], [Math.cos(a) * r, -6.5 - rand() * 2, Math.sin(a) * r]], 0.3);
  }

  // Leaves: one instanced mesh, coloured per course.
  const leaves = layout.canopy.branches.flatMap(b => b.leaves);
  // Leaf outline: two curves meeting at a tip (a pointed oval), about 1.3 long and 0.55 wide.
  const shape = new THREE.Shape();
  shape.moveTo(-0.65, 0);
  shape.quadraticCurveTo(0, 0.55, 0.65, 0);
  shape.quadraticCurveTo(0, -0.55, -0.65, 0);
  const leafGeo = new THREE.ShapeGeometry(shape, high ? 8 : 3);
  const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, side: THREE.DoubleSide });
  const leafMesh = new THREE.InstancedMesh(leafGeo, leafMat, Math.max(1, leaves.length));
  disposables.push(leafGeo, leafMat);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const s = new THREE.Vector3(1, 1, 1);
  leaves.forEach((leaf, i) => {
    e.set(-0.5 + rand() * 0.4, rand() * Math.PI * 2, (rand() - 0.5) * 0.6);
    q.setFromEuler(e);
    s.setScalar(1.25);
    m.compose(new THREE.Vector3(...leaf.position), q, s);
    leafMesh.setMatrixAt(i, m);
    leafMesh.setColorAt(i, new THREE.Color(leaf.color));
  });
  leafMesh.count = leaves.length;
  leafMesh.instanceMatrix.needsUpdate = true;
  if (leafMesh.instanceColor) leafMesh.instanceColor.needsUpdate = true;
  scene.add(leafMesh);

  // Ground: a faint disc where the trunk meets the soil.
  const groundGeo = new THREE.CircleGeometry(14, 48);
  const groundMat = new THREE.MeshBasicMaterial({ color: 0x0e1730, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.9;
  scene.add(ground);
  disposables.push(groundGeo, groundMat);

  const size = { w: 1, h: 1 };
  const v = new THREE.Vector3();
  const pose = p => {
    const c = cameraAt(p);
    camera.position.set(...c.pos);
    camera.lookAt(...c.look);
    camera.updateMatrixWorld();
  };
  pose(0);

  return {
    render(p) {
      pose(p);
      renderer.render(scene, camera);
    },
    resize(w, h) {
      size.w = Math.max(1, w); size.h = Math.max(1, h);
      renderer.setSize(size.w, size.h, false);
      camera.aspect = size.w / size.h;
      // Portrait screens need a wider view to fit the canopy across the width.
      camera.fov = camera.aspect < 1 ? Math.min(88, Math.max(50, ((2 * Math.atan(Math.tan(25 * Math.PI / 180) / camera.aspect)) * 180 / Math.PI) * 0.9)) : 50;
      camera.updateProjectionMatrix();
    },
    project(pos) {
      v.set(pos[0], pos[1], pos[2]).project(camera);
      return { x: (v.x * 0.5 + 0.5) * size.w, y: (-v.y * 0.5 + 0.5) * size.h, visible: v.z > -1 && v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1 };
    },
    setAccent(hex) { glow.color.set(hex); },
    dispose() {
      disposables.forEach(d => d.dispose());
      if (leafMesh.dispose) leafMesh.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    }
  };
}
