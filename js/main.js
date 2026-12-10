
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { createRobot } from "./robot.js";

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color("#F6EAF8");

// Camera
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(5, 4, 8);

// Renderer
const container = document.getElementById("robot-container");

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

// Lights
scene.add(new THREE.AmbientLight("#FFFFFF", 2));

const light = new THREE.DirectionalLight("#FFFFFF", 3);
light.position.set(5, 8, 5);
scene.add(light);

// Floor
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshStandardMaterial({ color: "#F9E4F0" })
);

floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.12;
scene.add(floor);

// Robot
const parts = createRobot(scene);

// Camera movement
const orbit = new OrbitControls(camera, renderer.domElement);
orbit.enableDamping = true;
orbit.target.set(0, 2.2, 0);
orbit.minDistance = 4;
orbit.maxDistance = 15;

// Temporary movements
const movements = new Map();

function moveTemporarily(part, axis, angle) {

    const key = part.uuid + axis;

    movements.set(key, {
        part: part,
        axis: axis,
        start: part.rotation[axis],
        target: angle,
        startTime: performance.now(),
        holdTime: 2200,
        returnTime: 500
    });
}

// Update movements smoothly
function updateMovements() {

    const now = performance.now();

    movements.forEach(function (move, key) {

        const elapsed = now - move.startTime;
        const current = move.part.rotation[move.axis];

        if (elapsed < move.holdTime) {

            move.part.rotation[move.axis] = move.target;

        } else if (elapsed < move.holdTime + move.returnTime) {

            const progress = (elapsed - move.holdTime) / move.returnTime;

            move.part.rotation[move.axis] =
                move.target * (1 - progress);

        } else {

            move.part.rotation[move.axis] = 0;
            movements.delete(key);
        }
    });
}

// Head
document.getElementById("head-left").onclick = () => {
    moveTemporarily(parts.headPivot, "y", 0.5);
};

document.getElementById("head-right").onclick = () => {
    moveTemporarily(parts.headPivot, "y", -0.5);
};

document.getElementById("head-nod").onclick = () => {
    moveTemporarily(parts.headPivot, "x", 0.3);
};

// Arms
document.getElementById("left-arm").onclick = () => {
    moveTemporarily(parts.leftArm, "z", -0.9);
};

document.getElementById("right-arm").onclick = () => {
    moveTemporarily(parts.rightArm, "z", 0.9);
};

document.getElementById("arms-up").onclick = () => {
    moveTemporarily(parts.leftArm, "z", -0.9);
    moveTemporarily(parts.rightArm, "z", 0.9);
};

document.getElementById("left-forward").onclick = () => {
    moveTemporarily(parts.leftArm, "x", -0.8);
};

document.getElementById("right-forward").onclick = () => {
    moveTemporarily(parts.rightArm, "x", -0.8);
};

document.getElementById("left-back").onclick = () => {
    moveTemporarily(parts.leftArm, "x", 0.8);
};

document.getElementById("right-back").onclick = () => {
    moveTemporarily(parts.rightArm, "x", 0.8);
};

document.getElementById("arms-down").onclick = () => {
    resetArms();
};

function resetArms() {
    
    movements.delete(parts.leftArm.uuid + "z");
    movements.delete(parts.rightArm.uuid + "z");
    movements.delete(parts.leftArm.uuid + "x");
    movements.delete(parts.rightArm.uuid + "x");
    walking = false;
parts.robot.position.z = 0;
    parts.leftArm.rotation.set(0, 0, 0);
    parts.rightArm.rotation.set(0, 0, 0);
}

// Legs
document.getElementById("left-leg").onclick = () => {
    moveTemporarily(parts.leftLeg, "x", 0.5);
};

document.getElementById("right-leg").onclick = () => {
    moveTemporarily(parts.rightLeg, "x", -0.5);
};

// Greeting
let waving = false;
let waveStart = 0;

const speech = document.getElementById("speech-bubble");

document.getElementById("wave").onclick = () => {

    if (waving) return;

    waving = true;
    waveStart = performance.now();

    speech.classList.add("show");
};


// Reset all
document.getElementById("reset-all").onclick = () => {

    movements.clear();

    parts.headPivot.rotation.set(0, 0, 0);
    parts.leftArm.rotation.set(0, 0, 0);
    parts.rightArm.rotation.set(0, 0, 0);
    parts.leftLeg.rotation.set(0, 0, 0);
    parts.rightLeg.rotation.set(0, 0, 0);

    waving = false;
    speech.classList.remove("show");
};

 // One walking step
let walking = false;
let walkStartTime = 0;
let walkStartPosition = 0;

document.getElementById("walk-step").onclick = function () {

    if (walking) return;

    movements.clear();

    walking = true;
    walkStartTime = performance.now();
    walkStartPosition = parts.robot.position.z;
};

// Animate one step
function updateWalking() {

    if (!walking) return;

    const elapsed = performance.now() - walkStartTime;
    const duration = 900;
    const progress = Math.min(elapsed / duration, 1);

    // Smooth movement
    const smooth = progress * progress * (3 - 2 * progress);

    // Move forward
    parts.robot.position.z =
        walkStartPosition + (0.45 * smooth);

    // Move legs and arms
    const swing = Math.sin(progress * Math.PI);

    parts.leftLeg.rotation.x = swing * 0.65;
    parts.rightLeg.rotation.x = -swing * 0.65;

    parts.leftArm.rotation.x = -swing * 0.35;
    parts.rightArm.rotation.x = swing * 0.35;

    // Finish the step
    if (progress >= 1) {

        walking = false;

        parts.leftLeg.rotation.x = 0;
        parts.rightLeg.rotation.x = 0;

        parts.leftArm.rotation.x = 0;
        parts.rightArm.rotation.x = 0;
    }
}

// Animation
function animate() {
    requestAnimationFrame(animate);

    updateMovements();
    updateWalking();

    if (waving) {

        const elapsed = performance.now() - waveStart;

        if (elapsed < 2500) {

            parts.rightArm.rotation.z =
                0.9 + Math.sin(elapsed * 0.012) * 0.3;

        } else {

            waving = false;
            parts.rightArm.rotation.z = 0;
            speech.classList.remove("show");
        }
    }

    orbit.update();
    renderer.render(scene, camera);
}

// Resize
function resizeScene() {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
}

window.addEventListener("resize", resizeScene);

resizeScene();
animate();
