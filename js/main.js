// ==================== DADOS DOS CULTOS ====================
const cultos = [
    {
        id: 'domingo-09h',
        titulo: 'Culto da Família',
        horario: '09h',
        dia: 'Domingo',
        ativo: true
    },
    {
        id: 'domingo-19h',
        titulo: 'Culto da Família',
        horario: '19h',
        dia: 'Domingo',
        ativo: true
    },
    {
        id: 'sabado-18h',
        titulo: 'Arena Jovem',
        horario: '18h',
        dia: 'Sábado',
        ativo: true
    },
    {
        id: 'sabado-20h',
        titulo: 'Arena Jovem',
        horario: '20h',
        dia: 'Sábado',
        ativo: true
    },
    {
        id: 'terca-20h',
        titulo: 'Culto de Fé',
        horario: '20h',
        dia: 'Terça',
        ativo: true
    }
];

// ==================== FUNÇÕES DE RENDERIZAÇÃO ====================

/**
 * Gera o HTML de um card de culto
 */
function gerarCardCulto(culto) {
    if (!culto.ativo) return '';
    
    return `
        <div class="culto-card" data-id="${culto.id}">
            <h3>${culto.titulo}</h3>
            <span class="culto-time">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                </svg>
                ${culto.dia} ${culto.horario}
            </span>
        </div>
    `;
}

/**
 * Renderiza os cultos no grid
 */
function renderizarCultosGrid() {
    const container = document.getElementById('cultos-grid-container');
    if (!container) return;
    
    container.innerHTML = cultos.map(gerarCardCulto).join('');
}

// ==================== PHOTO CAROUSEL ====================
class PhotoCarousel {
    constructor() {
        this.track = document.querySelector('.carousel-track');
        this.slides = document.querySelectorAll('.carousel-slide');
        this.dotsContainer = document.querySelector('.carousel-dots');
        this.prevBtn = document.querySelector('.carousel-btn-prev');
        this.nextBtn = document.querySelector('.carousel-btn-next');
        this.currentIndex = 0;
        // 3 images visible on desktop, 2 on tablet, 1 on mobile
        this.slidesToShow = this.getSlidesToShow();
        this.totalSlides = this.slides.length;
        this.intervalTime = 5000;
        
        // Bind methods
        this.prevSlide = this.prevSlide.bind(this);
        this.nextSlide = this.nextSlide.bind(this);
        
        // Add button event listeners
        this.prevBtn.addEventListener('click', () => {
            this.prevSlide();
            this.resetAutoSlide();
        });
        
        this.nextBtn.addEventListener('click', () => {
            this.nextSlide();
            this.resetAutoSlide();
        });

        // Handle resize
        window.addEventListener('resize', () => {
            const newSlidesToShow = this.getSlidesToShow();
            if (newSlidesToShow !== this.slidesToShow) {
                this.slidesToShow = newSlidesToShow;
                this.updateCarousel();
            }
        });

        this.autoSlide();
    }

    getSlidesToShow() {
        const width = window.innerWidth;
        if (width <= 768) return 1;
        if (width <= 1024) return 2;
        return 3;
    }

    getMaxIndex() {
        return Math.max(0, this.totalSlides - this.slidesToShow);
    }

    updateCarousel() {
        const maxIndex = this.getMaxIndex();
        
        // Loop infinito
        if (this.currentIndex > maxIndex) {
            this.currentIndex = 0;
        } else if (this.currentIndex < 0) {
            this.currentIndex = maxIndex;
        }

        const slideWidth = 100 / this.slidesToShow;
        const translateX = -(this.currentIndex * slideWidth);
        this.track.style.transform = `translateX(${translateX}%)`;

        // Atualizar classes de borda (efeito neblina)
        this.slides.forEach((slide, index) => {
            slide.classList.remove('edge');
            if (index < this.currentIndex || index >= this.currentIndex + this.slidesToShow) {
                slide.classList.add('edge');
            }
        });

        this.updateDots();
        this.updateButtons();
    }

    updateDots() {
        const dots = this.dotsContainer.querySelectorAll('.carousel-dot');
        const maxIndex = this.getMaxIndex();
        
        if (maxIndex === 0 || dots.length === 0) return;
        
        const activeDot = Math.floor((this.currentIndex / maxIndex) * (dots.length - 1));
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === activeDot);
        });
    }

    updateButtons() {
        // Optional: hide/show buttons based on carousel state
        // For infinite loop, buttons always visible
    }

    prevSlide() {
        const maxIndex = this.getMaxIndex();
        this.currentIndex--;
        if (this.currentIndex < 0) {
            this.currentIndex = maxIndex;
        }
        this.updateCarousel();
    }

    nextSlide() {
        const maxIndex = this.getMaxIndex();
        this.currentIndex++;
        if (this.currentIndex > maxIndex) {
            this.currentIndex = 0;
        }
        this.updateCarousel();
    }

    createDots() {
        const maxIndex = this.getMaxIndex();
        const numDots = Math.min(5, maxIndex + 1);
        
        // Clear existing dots
        this.dotsContainer.innerHTML = '';
        
        if (maxIndex === 0) return;
        
        for (let i = 0; i < numDots; i++) {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Ir para slide ${i + 1}`);
            dot.addEventListener('click', () => {
                this.currentIndex = i * Math.floor(maxIndex / (numDots - 1));
                if (this.currentIndex > maxIndex) this.currentIndex = maxIndex;
                this.updateCarousel();
                this.resetAutoSlide();
            });
            this.dotsContainer.appendChild(dot);
        }
    }

    autoSlide() {
        this.createDots();
        this.updateCarousel();
        
        this.intervalId = setInterval(() => {
            this.nextSlide();
        }, this.intervalTime);
    }

    resetAutoSlide() {
        clearInterval(this.intervalId);
        this.intervalId = setInterval(() => {
            this.nextSlide();
        }, this.intervalTime);
    }
}

// ==================== MAP FUNCTIONALITY ====================
function initCultosMap() {
    const mapContainer = document.querySelector('.cultos-map');
    if (mapContainer) {
        mapContainer.innerHTML = `
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.089169547584!2d-46.6565689246806!3d-23.565661578797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa281%3A0x5066d96924bb2a3b!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1699999999999!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style="border:0;" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade">
            </iframe>
        `;
    }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    renderizarCultosGrid();
    new PhotoCarousel();
    initCultosMap();
});

