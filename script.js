// Función para manejar el modo oscuro
class DarkModeManager {
    constructor() {
        this.darkModeButton = document.getElementById('darkModeToggle');
        this.body = document.body;
        this.init();
    }

    init() {
        // Verificar si hay preferencia guardada o preferencia del sistema
        const savedTheme = localStorage.getItem('pokewiki-theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        // Aplicar tema inicial
        if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
            this.enableDarkMode();
        } else {
            this.enableLightMode();
        }

        // Event listener para el botón
        this.darkModeButton.addEventListener('click', () => this.toggleDarkMode());
        
        // Escuchar cambios en las preferencias del sistema
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            // Solo aplicar cambio automático si no hay preferencia manual guardada
            if (!localStorage.getItem('pokewiki-theme')) {
                if (e.matches) {
                    this.enableDarkMode();
                } else {
                    this.enableLightMode();
                }
            }
        });

        this.updateButtonIcon();
    }

    enableDarkMode() {
        this.body.classList.add('dark');
        localStorage.setItem('pokewiki-theme', 'dark');
        this.updateButtonIcon();
    }

    enableLightMode() {
        this.body.classList.remove('dark');
        localStorage.setItem('pokewiki-theme', 'light');
        this.updateButtonIcon();
    }

    toggleDarkMode() {
        if (this.body.classList.contains('dark')) {
            this.enableLightMode();
        } else {
            this.enableDarkMode();
        }
    }

    updateButtonIcon() {
        const isDark = this.body.classList.contains('dark');
        
        // Actualizar el icono del botón
        this.darkModeButton.innerHTML = isDark 
            ? `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
               </svg>`
            : `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
               </svg>`;
        
        // Actualizar título del botón
        this.darkModeButton.title = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
    }

    // Método público para obtener el estado actual
    isDarkMode() {
        return this.body.classList.contains('dark');
    }
}

// Modificar la función setupEventListeners para usar el nuevo sistema
function setupEventListeners() {
    // Control de sidebar móvil
    document.getElementById('mobileMenuToggle').addEventListener('click', toggleMobileSidebar);
    document.getElementById('closeSidebar').addEventListener('click', closeMobileSidebar);
    document.getElementById('mobileOverlay').addEventListener('click', closeMobileSidebar);

    // Búsqueda con debouncing
    const searchInput = document.getElementById('searchInput');
    const debouncedSearch = debounce((e) => {
        appState.activeFilters.search = e.target.value;
        filterPokemon();
    }, 300);
    
    searchInput.addEventListener('input', debouncedSearch);
    
    // Filtro por generación
    document.getElementById('generationFilter').addEventListener('change', (e) => {
        appState.activeFilters.generation = e.target.value;
        filterPokemon();
    });
    
    // Ordenamiento
    document.getElementById('sortBy').addEventListener('change', (e) => {
        appState.activeFilters.sortBy = e.target.value;
        filterPokemon();
    });
    
    // Limpiar filtros
    document.getElementById('clearFilters').addEventListener('click', clearAllFilters);
    
    // Inicializar modo oscuro (REEMPLAZA la línea anterior)
    window.darkModeManager = new DarkModeManager();
    
    // Cerrar modal con ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closePokemonModal();
            closeMobileSidebar();
        }
    });
}