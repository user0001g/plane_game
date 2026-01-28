import * as THREE from 'three'
import * as utils from './utils.js'

const color = 0x87CEEB;
const ambientColor = 0x404040;
const camPosition = 5;

export function createWorld() {
    // scene

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(color);
    scene.fog = new THREE.Fog(color, 50, 150);

    // camera

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = camPosition;

    // renderer

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    // lights

    const ambient = new THREE.AmbientLight(ambientColor);
    const sun = new THREE.DirectionalLight(0xffffff, 2);
    sun.position.set(10, 20, 10);

    scene.add(ambient, sun);

    // terrain

    const geometry = new THREE.PlaneGeometry(200, 200, 20, 20);

    const terrain = new THREE.Mesh(
        geometry,
        new THREE.MeshStandardMaterial({color: 0x2e8b57, wireframe: false, roughness: 0.8})
    );

    // create mountains and update the geometry
    const positions = geometry.attributes.position.array;
    utils.createMountains(positions);
    geometry.computeVertexNormals();

    // rotate the terrain properly, then move it below the plane
    terrain.rotation.x = -Math.PI / 2;
    terrain.position.y = -25;
    scene.add(terrain);

    utils.handleResizing(camera, renderer);

    return { scene, camera, renderer, terrain };
}