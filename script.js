``javascript
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 180;
camera.position.y = 70;
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

const parameters = {
    count: 8000,
    size: 0.8,
    radius: 140,
    branches: 3,
    spin: 1.5,
    randomness: 0.4,
    power: 4,
    insideColor: '#ff0055',
    outsideColor: '#7a00ff'
};

let geometry = new THREE.BufferGeometry();
const positions = new Float32Array(parameters.count * 3);
const colors = new Float32Array(parameters.count * 3);

const colorInside = new THREE.Color(parameters.insideColor);
const colorOutside = new THREE.Color(parameters.outsideColor);

for (let i = 0; i < parameters.count; i++) {
    const i3 = i * 3;
    const radius = Math.random() * parameters.radius;
    const spinAngle = radius * parameters.spin;
    const branchAngle = ((i % parameters.branches) / parameters.branches) * Math.PI * 2;

    const randomX = Math.pow(Math.random(), parameters.power) * (Math.random() < 0.5 ? 1 : -1) * parameters.randomness * radius;
    const randomY = Math.pow(Math.random(), parameters.power) * (Math.random() < 0.5 ? 1 : -1) * parameters.randomness * radius;
    const randomZ = Math.pow(Math.random(), parameters.power) * (Math.random() < 0.5 ? 1 : -1) * parameters.randomness * radius;

    positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
    positions[i3 + 1] = randomY;
    positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

    const mixedColor = colorInside.clone();
    mixedColor.lerp(colorOutside, radius / parameters.radius);

    colors[i3] = mixedColor.r;
    colors[i3 + 1] = mixedColor.g;
    colors[i3 + 2] = mixedColor.b;
}

geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const material = new THREE.PointsMaterial({
    size: parameters.size,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
    transparent: true,
    opacity: 0.9
});

const points = new THREE.Points(geometry, material);
scene.add(points);

const clock = new THREE.Clock();
function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();
    if (points) points.rotation.y = elapsedTime * 0.12;
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

let currentStep = 0;
const music = document.getElementById('bg-music');

function nextStep() {
    if (currentStep === 0) {
        music.play().catch(e => console.log("Audio play blocked."));
    }

    currentStep++;

    const title = document.getElementById('card-title');
    const subtitle = document.getElementById('card-subtitle');
    const desc = document.getElementById('card-desc');
    const btn = document.getElementById('action-btn');

    if (currentStep === 1) {
        title.innerText = "Amor de mi Vida";
        subtitle.innerText = "Spidey & Kitty 🕸️";
        desc.innerText = "Cuanto más tiempo pasamos juntos, más claro tengo que eres tú.";
        btn.innerText = "Siguiente ✨";
    } 
    else if (currentStep === 2) {
        title.innerText = "Me Encantas";
        subtitle.innerText = "Universo Infinito 🌌";
        desc.innerText = "Si pudiera elegir cualquier lugar en el espacio, sería a tu lado.";
        btn.innerText = "Volver al inicio 🚀";
    } 
    else {
        currentStep = 0;
        title.innerText = "Te Amo My Star";
        subtitle.innerText = "LOVE";
        desc.innerText = "Presiona el botón para iniciar nuestro viaje espacial juntas.";
        btn.innerText = "INICIAR ❤️";
    }
}
