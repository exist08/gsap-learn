// Custom easing
CustomEase.create("smooth", "0.75, 0, 0.25, 1");

// ============================================
// THREE.JS SETUP
// ============================================

let scene, camera, renderer, carModel, modelScale;
let carAnimation = {
    rotation: { x: 0, y: 0, z: 0 },
    position: { x: 0, y: 0, z: 0 },
    scale: 1
};

function initThree() {
    console.log('Initializing Three.js...');
    
    // Check if THREE is available
    if (typeof THREE === 'undefined') {
        console.error('THREE.js not loaded!');
        document.getElementById('loading').textContent = 'Error: THREE.js not loaded';
        return;
    }
    
    // Check if GLTFLoader is available
    if (typeof THREE.GLTFLoader === 'undefined') {
        console.error('GLTFLoader not loaded!');
        document.getElementById('loading').textContent = 'Error: GLTFLoader not loaded';
        return;
    }
    
    console.log('THREE.js and GLTFLoader loaded successfully');
    
    // Scene
    scene = new THREE.Scene();

    // Camera
    camera = new THREE.PerspectiveCamera(
        45,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(0, 1, 5);
    camera.lookAt(0, 0, 0);

    // Renderer
    const canvas = document.getElementById('three-canvas');
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Only set these if they exist in this version
    if (THREE.sRGBEncoding !== undefined) {
        renderer.outputEncoding = THREE.sRGBEncoding;
    }
    if (THREE.ACESFilmicToneMapping !== undefined) {
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;
    }

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.5);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0x00d9ff, 0.8);
    fillLight.position.set(-5, 2, -5);
    scene.add(fillLight);

    const backLight = new THREE.DirectionalLight(0xff0080, 0.6);
    backLight.position.set(0, 3, -5);
    scene.add(backLight);

    const topLight = new THREE.DirectionalLight(0xffffff, 0.4);
    topLight.position.set(0, 10, 0);
    scene.add(topLight);

    // Load GLB Model
    const loader = new THREE.GLTFLoader();
    loader.load(
        'amg_w14_s1.glb',
        (gltf) => {
            carModel = gltf.scene;
            
            // Center and scale the model
            const box = new THREE.Box3().setFromObject(carModel);
            const center = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());
            
            const maxDim = Math.max(size.x, size.y, size.z);
            modelScale = 2.5 / maxDim;
            
            carModel.scale.set(modelScale, modelScale, modelScale);
            carModel.position.sub(center.multiplyScalar(modelScale));
            
            // Set initial animation values
            carAnimation.position.y = -0.5;
            carAnimation.rotation.y = Math.PI * 0.15;
            carAnimation.scale = 1;
            
            scene.add(carModel);
            
            console.log('Mercedes AMG W14 S1 model loaded successfully');
            
            // Show canvas with fade-in
            const canvas = document.getElementById('three-canvas');
            canvas.classList.add('loaded');
            
            // Hide loading indicator
            const loadingElement = document.getElementById('loading');
            gsap.to(loadingElement, {
                opacity: 0,
                duration: 0.5,
                delay: 0.3,
                onComplete: () => {
                    loadingElement.style.display = 'none';
                }
            });
            
            // Start animations after model is loaded
            setupScrollAnimations();
        },
        (progress) => {
            const percentComplete = (progress.loaded / progress.total * 100).toFixed(0);
            const loadingElement = document.getElementById('loading');
            if (loadingElement) {
                loadingElement.textContent = `Loading 3D Model... ${percentComplete}%`;
            }
            console.log('Loading model:', percentComplete + '%');
        },
        (error) => {
            console.error('Error loading model:', error);
            const loadingElement = document.getElementById('loading');
            if (loadingElement) {
                loadingElement.textContent = 'Error loading 3D model';
                loadingElement.style.color = '#ff0080';
            }
        }
    );

    // Animation loop
    animate();
}

function animate() {
    requestAnimationFrame(animate);
    
    if (carModel && modelScale) {
        // Apply animation values
        carModel.rotation.x = carAnimation.rotation.x;
        carModel.rotation.y = carAnimation.rotation.y;
        carModel.rotation.z = carAnimation.rotation.z;
        carModel.position.x = carAnimation.position.x;
        carModel.position.y = carAnimation.position.y;
        carModel.position.z = carAnimation.position.z;
        
        // Apply scale relative to base model scale
        const finalScale = modelScale * carAnimation.scale;
        carModel.scale.set(finalScale, finalScale, finalScale);
    }
    
    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Initialize Three.js
initThree();

// ============================================
// SCROLL-BASED 3D ANIMATIONS
// ============================================

function setupScrollAnimations() {
    if (!carModel) return;

    // Create a single timeline that controls all animations smoothly
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            // markers: true // Uncomment for debugging
        }
    });

    // Get all sections for smooth transitions
    const sections = gsap.utils.toArray('.section');
    const totalSections = sections.length;

    // Define keyframe positions for smooth transitions
    // Hero Section (0%)
    tl.to(carAnimation.rotation, { x: 0, y: Math.PI * 0.15, z: 0, duration: 1 }, 0)
      .to(carAnimation.position, { x: 0, y: -0.5, z: 0, duration: 1 }, 0)
      .to(carAnimation, { scale: 1, duration: 1 }, 0);

    // Speed Section (12.5%)
    tl.to(carAnimation.rotation, { x: 0, y: Math.PI * 0.5, z: 0, duration: 1 }, 1)
      .to(carAnimation.position, { x: -1.5, y: 0, z: 0, duration: 1 }, 1)
      .to(carAnimation, { scale: 1, duration: 1 }, 1);

    // Engine Section (25%) - Rear close-up
    tl.to(carAnimation.rotation, { x: -0.1, y: Math.PI, z: 0, duration: 1 }, 2)
      .to(carAnimation.position, { x: 1, y: -0.2, z: 0.5, duration: 1 }, 2)
      .to(carAnimation, { scale: 3, duration: 1 }, 2);

    // Aerodynamics Section (37.5%) - Top-down view
    tl.to(carAnimation.rotation, { x: -Math.PI * 0.4, y: Math.PI * 1.5, z: 0, duration: 1 }, 3)
      .to(carAnimation.position, { x: 0, y: 0.5, z: 0, duration: 1 }, 3)
      .to(carAnimation, { scale: 2.5, duration: 1 }, 3);

    // Tires Section (50%) - Front wheel close-up
    tl.to(carAnimation.rotation, { x: 0, y: Math.PI * 0.25, z: 0, duration: 1 }, 4)
      .to(carAnimation.position, { x: -1.2, y: -0.8, z: 1, duration: 1 }, 4)
      .to(carAnimation, { scale: 4, duration: 1 }, 4);

    // Dimensions Section (62.5%) - Full side view
    tl.to(carAnimation.rotation, { x: 0, y: Math.PI * 0.5, z: 0, duration: 1 }, 5)
      .to(carAnimation.position, { x: 0, y: 0, z: 0, duration: 1 }, 5)
      .to(carAnimation, { scale: 2, duration: 1 }, 5);

    // Technology Section (75%) - Front view
    tl.to(carAnimation.rotation, { x: 0, y: 0, z: 0, duration: 1 }, 6)
      .to(carAnimation.position, { x: 1.5, y: 0, z: 0, duration: 1 }, 6)
      .to(carAnimation, { scale: 2.5, duration: 1 }, 6);

    // Final Section (87.5%+) - Hero angle return
    tl.to(carAnimation.rotation, { x: -0.1, y: Math.PI * 0.15, z: 0, duration: 1 }, 7)
      .to(carAnimation.position, { x: 0, y: -0.5, z: 0, duration: 1 }, 7)
      .to(carAnimation, { scale: 2.5, duration: 1 }, 7);
}

// ============================================
// TEXT ANIMATIONS
// ============================================

// Hero Section Animations
gsap.to(".badge", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "smooth",
    delay: 0.3
});

gsap.to(".hero-title .line", {
    opacity: 1,
    y: 0,
    duration: 1.2,
    stagger: 0.2,
    ease: "smooth",
    delay: 0.5
});

gsap.to(".hero-subtitle", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "smooth",
    delay: 1
});

gsap.to(".scroll-indicator", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "smooth",
    delay: 1.3
});

// Parallax effect for hero background
gsap.to(".hero-background", {
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1
    },
    y: 300,
    opacity: 0
});

// Animate sections on scroll
const sections = document.querySelectorAll('.section:not(.hero):not(.final)');

sections.forEach((section) => {
    // Section number animation
    gsap.to(section.querySelector('.section-number'), {
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 50%",
            toggleActions: "play none none reverse"
        },
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "smooth"
    });

    // Title lines animation
    const titleLines = section.querySelectorAll('.title-line');
    titleLines.forEach((line, index) => {
        gsap.to(line, {
            scrollTrigger: {
                trigger: section,
                start: "top 75%",
                end: "top 45%",
                toggleActions: "play none none reverse"
            },
            opacity: 1,
            y: 0,
            duration: 1,
            delay: index * 0.1,
            ease: "smooth"
        });
    });

    // Feature items animation
    const featureItems = section.querySelectorAll('.feature-item');
    featureItems.forEach((item, index) => {
        gsap.to(item, {
            scrollTrigger: {
                trigger: section,
                start: "top 70%",
                end: "top 40%",
                toggleActions: "play none none reverse"
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.15,
            ease: "smooth"
        });
    });

    // Description animation
    gsap.to(section.querySelector('.section-description'), {
        scrollTrigger: {
            trigger: section,
            start: "top 65%",
            end: "top 35%",
            toggleActions: "play none none reverse"
        },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "smooth"
    });
});

// Final Section Animations
gsap.to(".final-title .line", {
    scrollTrigger: {
        trigger: ".final",
        start: "top 70%",
        end: "top 40%",
        toggleActions: "play none none reverse"
    },
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.2,
    ease: "smooth"
});

gsap.to(".final-subtitle", {
    scrollTrigger: {
        trigger: ".final",
        start: "top 65%",
        end: "top 35%",
        toggleActions: "play none none reverse"
    },
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "smooth"
});

gsap.to(".stars-logo", {
    scrollTrigger: {
        trigger: ".final",
        start: "top 60%",
        end: "top 30%",
        toggleActions: "play none none reverse"
    },
    opacity: 1,
    scale: 1,
    duration: 1,
    ease: "back.out(1.7)"
});

// Number counter animation
const animateNumbers = () => {
    const numberElements = document.querySelectorAll('.feature-number');
    
    numberElements.forEach((element) => {
        const section = element.closest('.section');
        const targetText = element.textContent;
        const hasPlus = targetText.includes('+');
        const numericValue = parseFloat(targetText.replace(/[^0-9.]/g, ''));
        
        ScrollTrigger.create({
            trigger: section,
            start: "top 70%",
            onEnter: () => {
                gsap.to(element, {
                    innerHTML: hasPlus ? numericValue + '+' : numericValue,
                    duration: 2,
                    snap: { innerHTML: 1 },
                    ease: "power1.out",
                    onUpdate: function() {
                        const currentValue = parseFloat(this.targets()[0].innerHTML);
                        if (targetText.includes('L')) {
                            element.innerHTML = currentValue.toFixed(1) + 'L';
                        } else if (targetText.includes('"')) {
                            element.innerHTML = Math.round(currentValue) + '"';
                        } else if (hasPlus) {
                            element.innerHTML = Math.round(currentValue) + '+';
                        } else if (targetText.includes('.')) {
                            element.innerHTML = currentValue.toFixed(2);
                        } else {
                            element.innerHTML = Math.round(currentValue).toLocaleString();
                        }
                    }
                });
            },
            once: true
        });
    });
};

// Initialize number animations
animateNumbers();

// Add floating animation to section numbers
gsap.to('.section-number', {
    y: 10,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.3
});

// Highlight animation on hover for feature items
const featureItems = document.querySelectorAll('.feature-item');
featureItems.forEach((item) => {
    item.addEventListener('mouseenter', () => {
        gsap.to(item, {
            scale: 1.05,
            duration: 0.3,
            ease: "back.out(1.7)"
        });
        
        gsap.to(item.querySelector('.feature-number'), {
            scale: 1.1,
            duration: 0.3,
            ease: "back.out(1.7)"
        });
    });
    
    item.addEventListener('mouseleave', () => {
        gsap.to(item, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
        });
        
        gsap.to(item.querySelector('.feature-number'), {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
        });
    });
});

// Resize handler
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
    }, 250);
});

console.log('Mercedes AMG W14 S1 - Interactive 3D Experience Loaded');
