import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

// camera

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 1000);
scene.fog = new THREE.Fog(0x8a6a00, 10, 250);
scene.add(camera);

camera.position.set(0, 4, 5);
camera.rotation.x = 0;

const controls = new PointerLockControls(camera, document.body);
document.addEventListener('click', () => {
    controls.lock();
});

const keys = {};
document.addEventListener('keydown', (e) => {
    keys[e.code] = true
});
document.addEventListener('keyup', (e) => {
    keys[e.code] = false;
});

// Piso and roof

const loader = new THREE.TextureLoader();
const floorTexture = loader.load('img/painted_wall_color.png')
floorTexture.wrapS = THREE.RepeatWrapping;
floorTexture.wrapT = THREE.RepeatWrapping;
floorTexture.repeat.set(40, 40);
const floorGeometry = new THREE.PlaneGeometry(2000, 2000);
const floorMaterial = new THREE.MeshBasicMaterial({map: floorTexture, color: 0xc8a96e});
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
scene.add(floor);  
floor.rotation.x = -Math.PI / 2;

const roofloader = new THREE.TextureLoader();
const TextureRoof = roofloader.load ('img/OfficeCeiling006_4K-JPG_AmbientOcclusion.jpg')
TextureRoof.wrapS = THREE.RepeatWrapping;
TextureRoof.wrapT = THREE.RepeatWrapping;
TextureRoof.repeat.set(30, 30);
const RoofMaterial = new THREE.MeshBasicMaterial({map:TextureRoof, color: 0xc8a96e});
const roof = new THREE.Mesh(floorGeometry, RoofMaterial);
scene.add(roof);
roof.position.set(0, 10, 0);
roof.rotation.x = Math.PI / 2;

// Pare

const Walloader = new THREE.TextureLoader();
const Walltexture = Walloader.load('img/Wall.jpg')
Walltexture.wrapS = THREE.RepeatWrapping;
Walltexture.wrapT = THREE.RepeatWrapping;
Walltexture.repeat.set(2, 2);
const WallGeometry = new THREE.BoxGeometry(80, 10, 0.5);
const WallMaterial = new THREE.MeshBasicMaterial({map: Walltexture, color: 0xd4a843});

const walls = [];
const raycaster = new THREE.Raycaster();

function createWall(x, y, z, rotY = 0) {

    const wall = new THREE.Mesh(WallGeometry, WallMaterial);
    
    wall.position.set(x, y, z);
    wall.rotation.y = rotY;
    scene.add(wall);
    walls.push(wall)
}
function randomWall() {
    const x = Math.random() * 2000 - 1000;
    const z = Math.random() * 2000 - 1000;
    const rotY = Math.round(Math.random()) * Math.PI / 2;
    createWall(x, 5, z, rotY);
    
}
for (let i = 0; i < 1050; i++) {
    randomWall();
}

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

function animate() {

    const dirFrente = camera.getWorldDirection(new THREE.Vector3());
    const dirAtras = dirFrente.clone().negate();
    const dirDerecha = new THREE.Vector3().crossVectors(dirFrente, camera.up).normalize();
    const dirIzquierda = dirDerecha.clone().negate();

    const speed = keys['ShiftLeft'] ? 0.4 : 0.1;

    raycaster.set(camera.position, dirFrente);
    const InterFrente = raycaster.intersectObjects(walls);
    if (InterFrente.length > 0 && InterFrente[0].distance < 2) {
        if (keys['KeyW']) controls.moveForward(-speed);
    }

    raycaster.set(camera.position, dirAtras);
    const Interatras = raycaster.intersectObjects(walls);
    if (Interatras.length > 0 && Interatras[0].distance < 2) {
        if (keys['KeyS']) controls.moveForward(speed);
    }

    raycaster.set(camera.position, dirIzquierda);
    const Interzquierda = raycaster.intersectObjects(walls);
    if (Interzquierda.length > 0 && Interzquierda[0].distance < 2) {
        if (keys['KeyA']) controls.moveRight(speed);
    }


    raycaster.set(camera.position, dirDerecha);
    const InterDerecha = raycaster.intersectObjects(walls);
    if (InterDerecha.length > 0 && InterDerecha[0].distance < 2) {
        if (keys['KeyD']) controls.moveRight(-speed);
    }

    if (keys['KeyW']) controls.moveForward(speed);
    if (keys['KeyS']) controls.moveForward(-speed);
    if (keys['KeyA']) controls.moveRight(-speed);
    if (keys['KeyD']) controls.moveRight(speed);

    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}
animate();