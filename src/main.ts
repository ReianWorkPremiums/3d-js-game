import * as THREE from 'three';

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

// Renderer
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Ground
const groundGeometry = new THREE.PlaneGeometry(10, 10);
const groundMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -2;
scene.add(ground);

// Lighting
const light = new THREE.AmbientLight(0x404040); // soft white light
scene.add(light);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
directionalLight.position.set(2, 2, 2);
scene.add(directionalLight);

// Player
const playerGeometry = new THREE.BoxGeometry(1, 1, 1);
const playerMaterial = new THREE.MeshStandardMaterial({ color: 0x0000ff });
const player = new THREE.Mesh(playerGeometry, playerMaterial);
player.position.y = -1;
scene.add(player);

// Obstacles
const obstacles: THREE.Mesh[] = [];
const obstacleSpeed = 0.05;

function spawnObstacle() {
    const obstacleGeometry = new THREE.BoxGeometry(1, 1, 1);
    const obstacleMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 });
    const obstacle = new THREE.Mesh(obstacleGeometry, obstacleMaterial);

    obstacle.position.x = (Math.random() - 0.5) * 10;
    obstacle.position.y = 5;
    obstacles.push(obstacle);
    scene.add(obstacle);
}

// Player Controls
const playerSpeed = 0.1;
const keys: { [key: string]: boolean } = {};

document.addEventListener('keydown', (event) => {
  keys[event.key] = true;
});

document.addEventListener('keyup', (event) => {
  keys[event.key] = false;
});


let score = 0;
const scoreElement = document.createElement('div');
scoreElement.style.position = 'absolute';
scoreElement.style.top = '10px';
scoreElement.style.left = '10px';
scoreElement.style.color = 'white';
scoreElement.style.fontFamily = 'monospace';
document.body.appendChild(scoreElement);

function animate() {
  requestAnimationFrame(animate);

  score++;
  scoreElement.innerText = `Score: ${score}`;

  if (keys['ArrowLeft']) {
    player.position.x -= playerSpeed;
  }
  if (keys['ArrowRight']) {
    player.position.x += playerSpeed;
  }

  // Move Obstacles
  obstacles.forEach((obstacle, index) => {
    obstacle.position.y -= obstacleSpeed;
    if (obstacle.position.y < -5) {
      scene.remove(obstacle);
      obstacles.splice(index, 1);
    }

    // Collision Detection
    const playerBox = new THREE.Box3().setFromObject(player);
    const obstacleBox = new THREE.Box3().setFromObject(obstacle);
    if (playerBox.intersectsBox(obstacleBox)) {
      alert('Game Over!');
      location.reload();
    }
  });

  renderer.render(scene, camera);
}

setInterval(spawnObstacle, 2000);
animate();