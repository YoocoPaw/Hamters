// =====================================================
// AUDIO (general para ambas galerías)
// =====================================================
let audioReady = false;
const baseAudio = new Audio('assets/audio/toy.mp3');

document.addEventListener('click', initAudio, { once: true });
document.addEventListener('touchstart', initAudio, { once: true });

function initAudio() {
    if (!audioReady) {
        baseAudio.play().then(() => {
            baseAudio.pause();
            baseAudio.currentTime = 0;
            audioReady = true;
        }).catch(() => {});
    }
}

function playToy() {
    if (!audioReady) return;
    const a = baseAudio.cloneNode(true);
    a.volume = 0.5;
    a.playbackRate = 0.6 + Math.random() * 1.4;
    a.play().catch(() => {});
}

// =====================================================
// MODAL CON NAVEGACIÓN POR DESLIZAMIENTO
// =====================================================
const modal = document.createElement('div');
modal.id = 'modal';
modal.setAttribute('role', 'dialog');
modal.setAttribute('aria-modal', 'true');

Object.assign(modal.style, {
    display: 'none',
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    zIndex: '10002',
    padding: '20px'
});

const modalContainer = document.createElement('div');
Object.assign(modalContainer.style, {
    position: 'relative',
    width: '100%',
    maxWidth: '90vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
});

const modalImg = document.createElement('img');
Object.assign(modalImg.style, {
    maxWidth: '95%',
    maxHeight: '75vh',
    borderRadius: '20px',
    objectFit: 'contain',
    animation: 'zoomIn 0.3s ease',
    boxShadow: '0 20px 60px rgba(178, 53, 162, 0.4)',
    cursor: 'grab'
});

const modalNombre = document.createElement('h2');
Object.assign(modalNombre.style, {
    color: 'white',
    marginTop: '20px',
    fontSize: 'clamp(18px, 5vw, 24px)',
    textAlign: 'center',
    wordBreak: 'break-word'
});

const prevBtn = document.createElement('button');
prevBtn.innerHTML = '‹';
Object.assign(prevBtn.style, {
    position: 'absolute',
    left: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'rgba(255, 255, 255, 0.2)',
    border: '2px solid rgba(255, 255, 255, 0.4)',
    color: 'white',
    fontSize: '40px',
    cursor: 'pointer',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
    zIndex: '100'
});

const nextBtn = document.createElement('button');
nextBtn.innerHTML = '›';
Object.assign(nextBtn.style, {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'rgba(255, 255, 255, 0.2)',
    border: '2px solid rgba(255, 255, 255, 0.4)',
    color: 'white',
    fontSize: '40px',
    cursor: 'pointer',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
    zIndex: '100'
});

prevBtn.addEventListener('mouseenter', () => {
    prevBtn.style.background = 'rgba(255, 255, 255, 0.3)';
    prevBtn.style.transform = 'translateY(-50%) scale(1.1)';
});

prevBtn.addEventListener('mouseleave', () => {
    prevBtn.style.background = 'rgba(255, 255, 255, 0.2)';
    prevBtn.style.transform = 'translateY(-50%) scale(1)';
});

nextBtn.addEventListener('mouseenter', () => {
    nextBtn.style.background = 'rgba(255, 255, 255, 0.3)';
    nextBtn.style.transform = 'translateY(-50%) scale(1.1)';
});

nextBtn.addEventListener('mouseleave', () => {
    nextBtn.style.background = 'rgba(255, 255, 255, 0.2)';
    nextBtn.style.transform = 'translateY(-50%) scale(1)';
});

modalContainer.appendChild(prevBtn);
modalContainer.appendChild(modalImg);
modalContainer.appendChild(nextBtn);

modal.appendChild(modalContainer);
modal.appendChild(modalNombre);

const modalCloseBtn = document.createElement('button');
modalCloseBtn.textContent = '✕';
Object.assign(modalCloseBtn.style, {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: 'rgba(255,255,255,0.2)',
    border: 'none',
    color: 'white',
    fontSize: '32px',
    cursor: 'pointer',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    zIndex: '10003',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)'
});

modalCloseBtn.addEventListener('mouseenter', () => {
    modalCloseBtn.style.background = 'rgba(255,255,255,0.4)';
    modalCloseBtn.style.transform = 'scale(1.1)';
});

modalCloseBtn.addEventListener('mouseleave', () => {
    modalCloseBtn.style.background = 'rgba(255,255,255,0.2)';
    modalCloseBtn.style.transform = 'scale(1)';
});

modal.appendChild(modalCloseBtn);
document.body.appendChild(modal);

// Variables para navegación
let allImages = [];
let currentImageIndex = 0;

// Agregar animación al head
const style = document.createElement('style');
style.textContent = `
    @keyframes zoomIn {
        from {
            opacity: 0;
            transform: scale(0.95);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

function updateModalImage() {
    if (allImages.length === 0) return;
    
    const imageData = allImages[currentImageIndex];
    modalImg.style.animation = 'none';
    setTimeout(() => {
        modalImg.src = imageData.imagen;
        modalImg.alt = imageData.nombre;
        modalNombre.textContent = imageData.nombre;
        modalImg.style.animation = 'zoomIn 0.3s ease';
    }, 10);
    
    // Actualizar estado de botones
    prevBtn.disabled = currentImageIndex === 0;
    nextBtn.disabled = currentImageIndex === allImages.length - 1;
    
    prevBtn.style.opacity = currentImageIndex === 0 ? '0.3' : '1';
    nextBtn.style.opacity = currentImageIndex === allImages.length - 1 ? '0.3' : '1';
}

function nextImage() {
    if (currentImageIndex < allImages.length - 1) {
        currentImageIndex++;
        updateModalImage();
        playToy();
    }
}

function prevImage() {
    if (currentImageIndex > 0) {
        currentImageIndex--;
        updateModalImage();
        playToy();
    }
}

prevBtn.addEventListener('click', prevImage);
nextBtn.addEventListener('click', nextImage);

// Navegación por teclado
document.addEventListener('keydown', e => {
    if (modal.style.display === 'flex') {
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    }
});

// Navegación por deslizamiento (swipe)
let touchStartX = 0;
let touchEndX = 0;

modalImg.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

modalImg.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const diff = touchStartX - touchEndX;
    const minSwipeDistance = 50;
    
    if (Math.abs(diff) > minSwipeDistance) {
        if (diff > 0) {
            nextImage();
        } else {
            prevImage();
        }
    }
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

modalCloseBtn.addEventListener('click', closeModal);

modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
        closeModal();
    }
});

function openModal(imagen, nombre, imageList) {
    allImages = imageList;
    currentImageIndex = imageList.findIndex(img => img.imagen === imagen);
    updateModalImage();
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    playToy();
    modalCloseBtn.focus();
}

// =====================================================
// GALERÍA DE RATONES
// =====================================================
const galeria = document.getElementById('galeriaContenedor');
const inputBusqueda = document.getElementById('busqueda');
const mascotas = window.RATONES || [];

function mostrarGaleria(lista) {
    galeria.innerHTML = '';
    
    if (lista.length === 0) {
        galeria.innerHTML = '<p style="grid-column: 1/-1; color: #999; padding: 40px 0;">No se encontraron ratoncitos</p>';
        return;
    }
    
    lista.forEach((m, idx) => {
        const btn = document.createElement('button');
        btn.className = 'card';
        btn.setAttribute('aria-label', `Ver ${m.nombre}`);
        btn.setAttribute('type', 'button');

        const img = document.createElement('img');
        img.src = m.imagen;
        img.alt = `${m.nombre} - Ratoncito`;
        img.loading = 'lazy';

        const nombre = document.createElement('span');
        nombre.textContent = m.nombre;
        nombre.className = 'nombre-overlay';

        btn.appendChild(img);
        btn.appendChild(nombre);

        btn.addEventListener('mouseenter', playToy);
        btn.addEventListener('touchstart', playToy);
        
        btn.addEventListener('click', () => {
            openModal(m.imagen, m.nombre, mascotas);
        });
        
        btn.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(m.imagen, m.nombre, mascotas);
            }
        });

        galeria.appendChild(btn);
    });
}

let searchTimeout;
inputBusqueda.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        const t = inputBusqueda.value.toLowerCase();
        mostrarGaleria(mascotas.filter(m => m.nombre.toLowerCase().includes(t)));
    }, 300);
});

mostrarGaleria(mascotas);

// =====================================================
// NUEVA GALERÍA DE COMISIONES HERMOSA
// =====================================================
const comisionesGaleria = document.getElementById('comisionesGaleria');
const comisionesGridCompleta = document.getElementById('comisionesGridCompleta');
const verMasBtn = document.getElementById('verMasBtn');
const comisionesModal = document.getElementById('comisionesModal');
const cerrarComisionesModal = document.getElementById('cerrarComisionesModal');
const comisiones = window.COMISIONES || [];

function renderComisionesGaleria() {
    comisionesGaleria.innerHTML = '';
    
    comisiones.forEach(c => {
        const wrapper = document.createElement('div');
        wrapper.style.cursor = 'pointer';
        
        const img = document.createElement('img');
        img.src = c.imagen;
        img.alt = `${c.nombre} - Comisión`;
        img.title = c.nombre;
        img.loading = 'lazy';
        
        wrapper.appendChild(img);
        
        wrapper.addEventListener('click', () => {
            openModal(c.imagen, c.nombre, comisiones);
        });
        
        wrapper.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(c.imagen, c.nombre, comisiones);
            }
        });
        
        comisionesGaleria.appendChild(wrapper);
    });
}

function renderComisionesGridCompleta() {
    comisionesGridCompleta.innerHTML = '';
    
    comisiones.forEach(c => {
        const wrapper = document.createElement('div');
        wrapper.style.cursor = 'pointer';
        
        const img = document.createElement('img');
        img.src = c.imagen;
        img.alt = `${c.nombre} - Comisión`;
        img.title = c.nombre;
        img.loading = 'lazy';
        
        wrapper.appendChild(img);
        
        wrapper.addEventListener('click', () => {
            openModal(c.imagen, c.nombre, comisiones);
        });
        
        wrapper.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(c.imagen, c.nombre, comisiones);
            }
        });
        
        comisionesGridCompleta.appendChild(wrapper);
    });
}

// Botón "Ver Todas las Comisiones"
verMasBtn.addEventListener('click', () => {
    comisionesModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Cerrar modal
cerrarComisionesModal.addEventListener('click', () => {
    comisionesModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Cerrar modal al hacer click fuera
comisionesModal.addEventListener('click', e => {
    if (e.target === comisionesModal || e.target === document.querySelector('.comisiones-modal-overlay')) {
        comisionesModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Cerrar modal con ESC
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && comisionesModal.classList.contains('active')) {
        comisionesModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Renderizar galerías
renderComisionesGaleria();
renderComisionesGridCompleta();

// Precargar imágenes
window.addEventListener('load', () => {
    [...mascotas, ...comisiones].forEach(item => {
        const img = new Image();
        img.src = item.imagen;
    });
});