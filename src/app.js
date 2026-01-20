import Navbar from './components/Navbar.js';
import Footer from './components/Footer.js';
import { initRouter } from './router/router.js';
import { initStore } from './state/store.js';

const app = document.getElementById('app');

// 1. Inicializar Store
initStore();

// 2. Crear layout
const layoutFragment = document.createDocumentFragment();

// Agregar Navbar
layoutFragment.appendChild(Navbar());

// Agregar contenedor main
const mainContainer = document.createElement('main');
mainContainer.className = 'container';
mainContainer.style.minHeight = '80vh';
layoutFragment.appendChild(mainContainer);

// Agregar Footer
layoutFragment.appendChild(Footer());

// Montar en el DOM
app.appendChild(layoutFragment);

// 3. Inicializar Router
initRouter(mainContainer);
