/* Three.js Interactive 3D Islamic Geometry Background */
(function () {
    let scene, camera, renderer, starMesh, particles;
    let targetRotationX = 0;
    let targetRotationY = 0;

    function createStarWireframe(radius, color) {
        const shape = new THREE.Shape();
        const points = 8;
        for (let i = 0; i < points * 2; i++) {
            const r = (i % 2 === 0) ? radius : radius * 0.5;
            const angle = (i / (points * 2)) * Math.PI * 2;
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;
            if (i === 0) shape.moveTo(x, y);
            else shape.lineTo(x, y);
        }
        shape.closePath();

        const geometry = new THREE.BufferGeometry().setFromPoints(shape.getPoints(32));
        const material = new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: 0.35 });
        return new THREE.LineLoop(geometry, material);
    }

    function onWindowResize() {
        if (!camera || !renderer) return;
        camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }

    function animate3D() {
        requestAnimationFrame(animate3D);

        if (starMesh) {
            starMesh.rotation.z += 0.0015;
            starMesh.rotation.x += (targetRotationX - starMesh.rotation.x) * 0.05;
            starMesh.rotation.y += (targetRotationY - starMesh.rotation.y) * 0.05;
        }

        if (particles) {
            particles.rotation.y -= 0.0005;
        }

        if (renderer && scene && camera) {
            renderer.render(scene, camera);
        }
    }

    window.init3D = function init3D() {
        const container = document.getElementById('canvas-container');
        if (!container || !window.THREE) return;

        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x041c15, 0.0015);

        camera = new THREE.PerspectiveCamera(60, window.innerWidth / Math.max(window.innerHeight, 1), 0.1, 1000);
        camera.position.z = 40;

        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const group = new THREE.Group();
        const star1 = createStarWireframe(16, 0xd4af37);
        const star2 = createStarWireframe(24, 0x145c47);
        star2.rotation.z = Math.PI / 8;

        group.add(star1);
        group.add(star2);
        starMesh = group;
        scene.add(starMesh);

        const particleCount = 200;
        const particleGeo = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 100;
            positions[i + 1] = (Math.random() - 0.5) * 100;
            positions[i + 2] = (Math.random() - 0.5) * 100;
        }

        particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particleMat = new THREE.PointsMaterial({
            color: 0xd4af37,
            size: 0.4,
            transparent: true,
            opacity: 0.6
        });

        particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);

        document.addEventListener('mousemove', (e) => {
            const mouseX = (e.clientX / window.innerWidth) - 0.5;
            const mouseY = (e.clientY / window.innerHeight) - 0.5;
            targetRotationY = mouseX * 0.5;
            targetRotationX = mouseY * 0.5;
        });

        window.addEventListener('resize', onWindowResize);
        animate3D();
    };
})();
