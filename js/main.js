import * as THREE from 'three';
import { OrbitControls } from 'jsm/controls/OrbitControls.js';

// Scene, Camera, Renderer (from original index.html)
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
renderer.domElement.style.zIndex = '0';


// Earth Sphere (from original index.html)
const geometry = new THREE.SphereGeometry(2, 64, 64);
const texture = new THREE.TextureLoader().load("https://threejs.org/examples/textures/land_ocean_ice_cloud_2048.jpg");
const material = new THREE.MeshPhongMaterial({ map: texture });
const earth = new THREE.Mesh(geometry, material);
scene.add(earth);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // Smooth dragging
controls.enableZoom = true; // Allow zoom
controls.enablePan = false;
controls.dampingFactor = 0.05; // Adjust damping for smoother rotation
controls.rotateSpeed = 1.0; // Control rotation speed
controls.zoomSpeed = 1.2; // Control zoom speed
controls.target.set(0, 0, 0); // Focus on Earth's center
controls.minDistance = 2; // Minimum zoom distance
controls.maxDistance = 10; // Maximum zoom distance



// Lights (from original index.html)
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 3, 5).normalize();
scene.add(light);

camera.position.z = 5;

// Animation Loop (from original index.html)

// Zoom animation parameters
let targetZoom = 5; // Default camera z position
const zoomedInPosition = 3; // Closer position for zoom
const zoomSpeed = 0.05; // Speed of zoom transition

// Function to lerp (linearly interpolate) camera position
function lerp(start, end, t) {
  return start + (end - start) * t;
}

// Flag to track if zooming is active
let isZooming = false;


// Get all form input fields
const inputs = document.querySelectorAll('#firstName, #lastName, #email, #phone');

// Add focus event listeners to each input
inputs.forEach(input => {
  input.addEventListener('focus', () => {
    targetZoom = zoomedInPosition; // Set target zoom position
    isZooming = true; // Start zooming
  });

// Optional: Reset zoom on blur (when user leaves the field)
  input.addEventListener('blur', () => {
    targetZoom = 5; // Reset to original position
    isZooming = true; // Start zooming out
  });
});


function animate() {
  requestAnimationFrame(animate);
  earth.rotation.y += 0.002;
  earth.rotation.x += 0.002; 
  // spin Earth
  controls.update();

if (isZooming) {
    camera.position.z = lerp(camera.position.z, targetZoom, zoomSpeed);
    // Stop zooming when close enough to target
    if (Math.abs(camera.position.z - targetZoom) < 0.01) {
      camera.position.z = targetZoom;
      isZooming = false;
    }
  }



  renderer.render(scene, camera);
  
}
animate();




// Resize (from original index.html)

function handleWindowResize () {
  camera.aspect = window.innerWidth /window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener("resize", handleWindowResize);





// Code from index.js
const w = window.innerWidth;
const h = window.innerHeight;

// const earthGroup = new THREE.Group();
// earthGroup.rotation.z = -23.4 * Math.PI /180; 
// scene.add(earthGroup);



// const loader = new THREE.TextureLoader();
// const geo = new THREE.IcosahedronGeometry(1, 12);
// const mat = new THREE.MeshStandardMaterial({map: loader.load("./textures/00_earthmap1k.jpg")});

// const earthMesh = new THREE.Mesh(geo, mat); 
// earthGroup.add(earthMesh);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444);
scene.add(hemiLight);



// THERE ARE THREE THINGS THREE JS NEEDS FOR SCENE 
// 1 RENDERER 
// 2 CAMERA 
// 3 SCENE OBJECT