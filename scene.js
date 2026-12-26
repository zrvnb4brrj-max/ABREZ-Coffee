import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const canvas = document.querySelector("#scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
const camera = new THREE.PerspectiveCamera(35, 1, .1, 50);
camera.position.set(0, 2.1, 8); camera.lookAt(0, 0, 0);
const key = new THREE.SpotLight(0xffe2b0, 90, 30, .5, .7);
key.position.set(-3, 6, 4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
const rim = new THREE.PointLight(0x4fd1b5, 25); rim.position.set(3, 1, -3);
scene.add(key, rim);

const glaze = new THREE.MeshPhysicalMaterial({ color: 0xf1ead8, roughness: .18, clearcoat: 1 });
const gold = new THREE.MeshStandardMaterial({ color: 0xd4a84f, metalness: 1, roughness: .22 });
const cup = new THREE.Group(); scene.add(cup);
const add = (geo, mat, y = 0, parent = cup) => {
  const m = new THREE.Mesh(geo, mat); m.position.y = y; m.castShadow = m.receiveShadow = true; parent.add(m); return m;
};
const lathe = pts => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 96);
add(lathe([[0,-1],[.65,-1],[.75,-.9],[.92,-.3],[1.02,.5],[1.05,1],[.99,1.03],[.96,.5],[.86,-.3],[.65,-.85],[0,-.85]]), glaze);
add(lathe([[0,-1.16],[1,-1.16],[1.65,-.95],[1.68,-.9],[1,-1.04],[0,-1.04]]), glaze);
add(new THREE.TorusGeometry(1.02, .028, 16, 96), gold, 1.02).rotation.x = Math.PI / 2;
add(new THREE.TorusGeometry(1.66, .022, 12, 96), gold, -.91).rotation.x = Math.PI / 2;
add(new THREE.CircleGeometry(.98, 64), new THREE.MeshStandardMaterial({ color: 0x4a2410, roughness: .12 }), .85).rotation.x = -Math.PI / 2;
const handle = add(new THREE.TorusGeometry(.48, .11, 20, 48, Math.PI * 1.25), glaze, .1);
handle.position.x = .95; handle.rotation.z = -Math.PI * .62;

// الشعار مرسوم على نسيج يلتف حول الكوب
const art = Object.assign(document.createElement("canvas"), { width: 1024, height: 400 });
const logoMap = new THREE.CanvasTexture(art);
logoMap.colorSpace = THREE.SRGBColorSpace; logoMap.anisotropy = 8;
function drawLogo() {
  const g = art.getContext("2d");
  g.clearRect(0, 0, 1024, 400); g.fillStyle = "#96701f"; g.textAlign = "center";
  g.font = "700 170px 'Cormorant Garamond', serif"; g.fillText("ABREZ", 512, 210);
  g.font = "700 92px 'Reem Kufi', sans-serif"; g.fillText("أبريز", 512, 330);
  logoMap.needsUpdate = true;
}
Promise.all([document.fonts.load("700 100px 'Cormorant Garamond'"), document.fonts.load("700 100px 'Reem Kufi'", "أبريز")]).finally(drawLogo);
add(new THREE.CylinderGeometry(1.029, .929, .8, 64, 1, true, -.95, 1.9), new THREE.MeshStandardMaterial({ map: logoMap, transparent: true, metalness: .5, roughness: .3 }), .1);

const beanGeo = new THREE.SphereGeometry(.13, 20, 14).scale(1, .65, 1.45);
const beanMat = new THREE.MeshStandardMaterial({ color: 0x3b1d0c, roughness: .4 });
const beans = new THREE.Group(); scene.add(beans);
for (let i = 0; i < 34; i++) {
  const b = add(beanGeo, beanMat, 0, beans), a = i * 2.4, r = 2.2 + (i % 5) * .45;
  b.position.set(Math.cos(a) * r, Math.sin(i * 1.7) * 2, Math.sin(a) * r - 1);
  b.rotation.set(i, i * 2, i * 3);
}
const puff = document.createElement("canvas"); puff.width = puff.height = 64;
const p = puff.getContext("2d"), grd = p.createRadialGradient(32, 32, 0, 32, 32, 32);
grd.addColorStop(0, "#fff"); grd.addColorStop(1, "#fff0"); p.fillStyle = grd; p.fillRect(0, 0, 64, 64);
const steamMap = new THREE.CanvasTexture(puff);
const steam = Array.from({ length: 18 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamMap, transparent: true, depthWrite: false })); cup.add(s); return s; });
const floor = add(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: .45 }), -1.18, cup);
floor.rotation.x = -Math.PI / 2; floor.castShadow = false;

// x موضع أفقي، r دوران، s حجم، o ظهور
const state = { x: 1, r: -.25, s: 1, o: 1 }, mouse = { x: 0, y: 0 };
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const steps = { story: [-1, 6, .95, 1], menu: [-1.3, 8, .7, .18], specialty: [1, 12.3, 1.05, 1], sweets: [-1.3, 14, .7, .18] };
  let prev = { ...state };
  for (const [id, [x, r, s, o]] of Object.entries(steps)) {
    const next = { x, r, s, o };
    gsap.fromTo(state, prev, { ...next, immediateRender: false, scrollTrigger: { trigger: "#" + id, start: "top bottom", end: "top 25%", scrub: 1 } });
    prev = next;
  }
  if (!still) gsap.from(cup.position, { y: -4, duration: 1.8, ease: "expo.out" });
}
addEventListener("pointermove", e => { mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5; });
function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
}
addEventListener("resize", resize); resize();
renderer.setAnimationLoop(ms => {
  const t = still ? 0 : ms / 1000, narrow = innerWidth < 800;
  const half = Math.tan(THREE.MathUtils.degToRad(17.5)) * 8 * camera.aspect;
  const dir = document.documentElement.dir === "rtl" ? -1 : 1;
  cup.position.x = narrow ? 0 : state.x * dir * half * .45;
  const scale = state.s * (narrow ? Math.min(.75, half / 2) : 1);
  cup.scale.setScalar(scale);
  cup.position.z = 0;
  if (narrow) cup.position.y = 1;
  cup.rotation.y += (state.r + mouse.x * .9 - cup.rotation.y) * .06;
  cup.rotation.x += (mouse.y * .3 - cup.rotation.x) * .06;
  beans.rotation.y = t * .05 + scrollY * .0004 + mouse.x * .2;
  beans.position.y = Math.sin(t * .6) * .12;
  steam.forEach((s, i) => {
    const k = (t * .16 + i / steam.length) % 1;
    s.position.set(Math.sin(k * 7 + i) * .25 * k, 1 + k * 1.9, Math.cos(i) * .25);
    s.scale.setScalar(.25 + k * .8);
    s.material.opacity = Math.sin(k * Math.PI) * .13;
  });
  canvas.style.opacity = narrow && scrollY > innerHeight * .5 ? Math.min(state.o, .25) : state.o;
  renderer.render(scene, camera);
});
