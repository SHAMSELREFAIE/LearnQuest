// ============================
// 3D Scenes using Three.js
// ============================
function init3D(section) {
    let container, scene, camera, renderer;

    if(section === 'dyslexia') container = document.getElementById('reading-3d');
    else if(section === 'dysgraphia') container = document.getElementById('writing-3d');
    else if(section === 'dyscalculia') container = document.getElementById('math-3d');
    else return;

    // Create scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87CEEB); // لون السماء

    // Camera
    camera = new THREE.PerspectiveCamera(75, container.clientWidth/container.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    renderer = new THREE.WebGLRenderer({alpha:true, antialias:true});
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Light
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(5,5,5);
    scene.add(light);

    // Basic 3D objects for demonstration
    let objects = [];

    if(section === 'dyslexia'){
        // حروف تتحرك
        const letters = ['أ','ب','ت','ث','ج'];
        letters.forEach((l,i)=>{
            const geometry = new THREE.BoxGeometry(0.8,0.8,0.8);
            const material = new THREE.MeshStandardMaterial({color: Math.random()*0xffffff});
            const cube = new THREE.Mesh(geometry, material);
            cube.position.x = i*1.2 - 2;
            cube.position.y = Math.sin(i);
            scene.add(cube);
            objects.push(cube);
        });
    }
    else if(section === 'dysgraphia'){
        // مسارات مضيئة
        const geometry = new THREE.TorusGeometry(2,0.1,16,100);
        const material = new THREE.MeshStandardMaterial({color:0xffa500});
        const torus = new THREE.Mesh(geometry, material);
        scene.add(torus);
        objects.push(torus);
    }
    else if(section === 'dyscalculia'){
        // كواكب وأرقام
        for(let i=0;i<5;i++){
            const geometry = new THREE.SphereGeometry(0.5,32,32);
            const material = new THREE.MeshStandardMaterial({color:Math.random()*0xffffff});
            const sphere = new THREE.Mesh(geometry,material);
            sphere.position.x = Math.random()*4-2;
            sphere.position.y = Math.random()*2-1;
            scene.add(sphere);
            objects.push(sphere);
        }
    }

    // Animate
    function animate(){
        requestAnimationFrame(animate);
        objects.forEach(obj => obj.rotation.y += 0.01);
        renderer.render(scene,camera);
    }
    animate();
}

// ============================
// Pronounce letters for dyslexia
// ============================
function pronounce(letter){
    const utterance = new SpeechSynthesisUtterance(letter);
    utterance.lang = 'ar-SA';
    utterance.rate = 1.2;
    window.speechSynthesis.speak(utterance);
}

// ============================
// Drag & Drop for dyslexia
// ============================
let dragged = null;
document.querySelectorAll('.letter').forEach(item=>{
    item.setAttribute('draggable', true);
    item.addEventListener('dragstart', e=>{
        dragged = e.target;
    });
});

const dropArea = document.getElementById('drop-area');
if(dropArea){
    dropArea.addEventListener('dragover', e=>e.preventDefault());
    dropArea.addEventListener('drop', e=>{
        e.preventDefault();
        if(dragged){
            dropArea.appendChild(dragged);
            checkWord();
        }
    });
}

function checkWord(){
    if(dropArea.textContent.includes('أب')){
        alert('✅ صحيح! تم تكوين الكلمة');
        updateProgress();
    }
}

// ============================
// Drawing for dysgraphia
// ============================
const canvas = document.getElementById('drawing-canvas');
if(canvas){
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = "#4f46e5";
    ctx.lineWidth = 5;
    let drawing = false;

    canvas.addEventListener('mousedown', ()=>{drawing=true; ctx.beginPath();});
    canvas.addEventListener('mouseup', ()=>{drawing=false;});
    canvas.addEventListener('mousemove', e=>{
        if(drawing){
            ctx.lineTo(e.offsetX, e.offsetY);
            ctx.stroke();
        }
    });
}

// ============================
// Math check for dyscalculia
// ============================
const checkBtn = document.getElementById('check-answer');
if(checkBtn){
    checkBtn.addEventListener('click', ()=>{
        const input = document.getElementById('math-input').value;
        if(parseInt(input)===5){
            alert('✅ إجابة صحيحة!');
            updateProgress();
        } else alert('❌ حاول مرة أخرى');
    });
}

// ============================
// Progress tracker
// ============================
function updateProgress(){
    let progress = parseInt(localStorage.getItem('progress') || 0) + 10;
    if(progress>100) progress=100;
    localStorage.setItem('progress', progress);
    const bar = document.getElementById('progress-bar');
    const text = document.getElementById('progress');
    if(bar) bar.style.width = progress+'%';
    if(text) text.textContent = progress+'%';
}

// ============================
// Initialize 3D scenes per page
// ============================
window.addEventListener('load', ()=>{
    if(document.getElementById('reading-3d')) init3D('dyslexia');
    if(document.getElementById('writing-3d')) init3D('dysgraphia');
    if(document.getElementById('math-3d')) init3D('dyscalculia');
});
