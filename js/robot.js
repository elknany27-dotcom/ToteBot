
import * as THREE from "three";

// Materials
function material(color, metalness = 0.1) {
    return new THREE.MeshStandardMaterial({
        color,
        roughness: 0.35,
        metalness
    });
}

// Create a sphere
function sphere(radius, color, scale = [1, 1, 1]) {
    const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 32, 32),
        material(color)
    );

    mesh.scale.set(...scale);
    return mesh;
}

// Create a box
function box(width, height, depth, color) {
    return new THREE.Mesh(
        new THREE.BoxGeometry(width, height, depth),
        material(color)
    );
}

// Create Toti
export function createRobot(scene) {

    const robot = new THREE.Group();

    const pink = "#F58FC5";
    const lightPink = "#FFD0E8";
    const lavender = "#B99AEF";
    const purple = "#8756D8";
    const white = "#FDFBFF";
    const black = "#21162F";

    // Body
    const body = sphere(0.7, white, [1, 1.05, 0.65]);
    body.position.y = 2.25;
    robot.add(body);

    // Chest heart
    const heart = sphere(0.22, pink, [1, 1, 0.25]);
    heart.position.set(0, 2.35, 0.49);
    robot.add(heart);

    // Heart center
    const heartLight = sphere(0.10, white, [1, 1, 0.3]);
    heartLight.position.set(0, 2.35, 0.55);
    robot.add(heartLight);

    // Head joint
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 3.35, 0);
    robot.add(headPivot);

    // Head
    const head = sphere(0.75, white, [1.15, 0.9, 0.8]);
    headPivot.add(head);

    // Face screen
    const face = sphere(0.55, black, [1.15, 0.72, 0.22]);
    face.position.set(0, 0, 0.48);
    headPivot.add(face);

    // Eyes
    const leftEye = sphere(0.13, "#B77BFF", [1, 1.15, 0.5]);
    leftEye.position.set(-0.25, 0.06, 0.61);
    headPivot.add(leftEye);

    const rightEye = sphere(0.13, "#B77BFF", [1, 1.15, 0.5]);
    rightEye.position.set(0.25, 0.06, 0.61);
    headPivot.add(rightEye);

    // Eye highlights
    const leftShine = sphere(0.045, white);
    leftShine.position.set(-0.28, 0.11, 0.68);
    headPivot.add(leftShine);

    const rightShine = sphere(0.045, white);
    rightShine.position.set(0.22, 0.11, 0.68);
    headPivot.add(rightShine);

    // Smile
    const smile = sphere(0.075, pink, [1.5, 0.35, 0.4]);
    smile.position.set(0, -0.19, 0.63);
    headPivot.add(smile);

    // Eyelashes
    const lashLeft = box(0.10, 0.025, 0.025, purple);
    lashLeft.position.set(-0.27, 0.24, 0.62);
    headPivot.add(lashLeft);

    const lashRight = box(0.10, 0.025, 0.025, purple);
    lashRight.position.set(0.27, 0.24, 0.62);
    headPivot.add(lashRight);

    // Antenna
    const antenna = box(0.055, 0.3, 0.055, lavender);
    antenna.position.set(0, 0.82, 0);
    headPivot.add(antenna);

    const antennaBall = sphere(0.11, pink);
    antennaBall.position.set(0, 1, 0);
    headPivot.add(antennaBall);

    // Bow
    const bowLeft = sphere(0.25, pink, [1.2, 0.65, 0.35]);
    bowLeft.position.set(-0.32, 0.78, 0.36);
    bowLeft.rotation.z = 0.4;
    headPivot.add(bowLeft);

    const bowRight = sphere(0.25, pink, [1.2, 0.65, 0.35]);
    bowRight.position.set(0.08, 0.78, 0.36);
    bowRight.rotation.z = -0.4;
    headPivot.add(bowRight);

    const bowCenter = sphere(0.11, lavender);
    bowCenter.position.set(-0.12, 0.78, 0.52);
    headPivot.add(bowCenter);

    // Skirt
    const skirt = new THREE.Mesh(
        new THREE.CylinderGeometry(0.48, 0.85, 0.48, 32),
        material(pink)
    );

    skirt.position.y = 1.65;
    robot.add(skirt);

    // Skirt decoration
    const skirtBand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.49, 0.86, 0.08, 32),
        material(lavender)
    );

    skirtBand.position.y = 1.47;
    robot.add(skirtBand);

    // Arms
    function createArm(side) {

        const pivot = new THREE.Group();
        pivot.position.set(side * 0.78, 2.75, 0);
        robot.add(pivot);

        // Shoulder
        const shoulder = sphere(0.25, lavender);
        pivot.add(shoulder);

        // Upper arm
        const upperArm = sphere(0.22, white, [0.85, 1.5, 0.85]);
        upperArm.position.y = -0.35;
        pivot.add(upperArm);

        // Wrist
        const wrist = sphere(0.16, purple);
        wrist.position.y = -0.70;
        pivot.add(wrist);

        // Hand
        const hand = sphere(0.22, lightPink);
        hand.position.y = -0.88;
        pivot.add(hand);

        return pivot;
    }

    const leftArm = createArm(-1);
    const rightArm = createArm(1);

    // Legs
    function createLeg(x) {

        const pivot = new THREE.Group();
        pivot.position.set(x, 1.35, 0);
        robot.add(pivot);

        const leg = sphere(0.22, white, [0.9, 1.8, 0.9]);
        leg.position.y = -0.35;
        pivot.add(leg);

        const knee = sphere(0.16, lavender);
        knee.position.y = -0.62;
        pivot.add(knee);

        const foot = sphere(0.30, pink, [1.2, 0.65, 1.5]);
        foot.position.set(0, -0.85, 0.12);
        pivot.add(foot);

        return pivot;
    }

    const leftLeg = createLeg(-0.35);
    const rightLeg = createLeg(0.35);

    scene.add(robot);

    return {
        robot,
        headPivot,
        leftArm,
        rightArm,
        leftLeg,
        rightLeg
    };
}
