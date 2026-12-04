// =========================================
// CARGAR COMPONENTES (HEADER Y FOOTER)
// =========================================
document.addEventListener("DOMContentLoaded", () => {
    // Cargar Header y luego inicializar el Sidebar
    fetch("components/header.html")
        .then(res => res.text())
        .then(data => {
            document.getElementById("header-container").innerHTML = data;
            inicializarSidebar();
        });

    // Cargar Footer
    fetch("components/footer.html")
        .then(res => res.text())
        .then(data => {
            document.getElementById("footer-container").innerHTML = data;
        });
});

// =========================================
// CONTROL DEL SIDEBAR PLEGABLE IZQUIERDO
// =========================================
function inicializarSidebar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const toggleIcon = document.getElementById('toggleIcon');
    const mainWrapper = document.getElementById('mainWrapper');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');

    if (window.innerWidth <= 768) {
        sidebar.classList.add('collapsed');
        mainWrapper.classList.add('expanded');
        toggleIcon.textContent = '▶';
    }

    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        mainWrapper.classList.toggle('expanded');
        toggleIcon.textContent = sidebar.classList.contains('collapsed') ? '▶' : '◀';
    });

    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                sidebar.classList.add('collapsed');
                mainWrapper.classList.add('expanded');
                toggleIcon.textContent = '▶';
            }
        });
    });
}

// =========================================
// CATÁLOGO DE 19 COLORES
// =========================================
const coloresDisponibles = [
    { nombre: "Negro", hex: "#111111" },
    { nombre: "Blanco", hex: "#FFFFFF" },
    { nombre: "Plomo Jaspe", hex: "#9CA3AF" },
    { nombre: "Plomo Rata", hex: "#4B5563" },
    { nombre: "Azul Marino", hex: "#1E3A8A" },
    { nombre: "Azul Rey", hex: "#2563EB" },
    { nombre: "Celeste", hex: "#60A5FA" },
    { nombre: "Turquesa", hex: "#06B6D4" },
    { nombre: "Rojo", hex: "#DC2626" },
    { nombre: "Guindo", hex: "#7F1D1D" },
    { nombre: "Verde Botella", hex: "#065F46" },
    { nombre: "Verde Bandera", hex: "#16A34A" },
    { nombre: "Verde Menta", hex: "#6EE7B7" },
    { nombre: "Amarillo", hex: "#FACC15" },
    { nombre: "Naranja", hex: "#F97316" },
    { nombre: "Rosado", hex: "#F472B6" },
    { nombre: "Fucsia", hex: "#DB2777" },
    { nombre: "Lila", hex: "#C084FC" },
    { nombre: "Beige / Arena", hex: "#E5D3B3" }
];

const colorGrid = document.getElementById('colorGrid');
const selectedColorName = document.getElementById('selectedColorName');
const colorInput = document.getElementById('colorInput');

coloresDisponibles.forEach((color, index) => {
    const item = document.createElement('div');
    item.className = `color-item ${index === 0 ? 'active' : ''}`;
    item.innerHTML = `
        <div class="color-circle" style="background-color: ${color.hex};"></div>
        <div class="color-name">${color.nombre}</div>
    `;

    item.addEventListener('click', () => {
        document.querySelectorAll('.color-item').forEach(el => el.classList.remove('active'));
        item.classList.add('active');
        selectedColorName.textContent = color.nombre;
        colorInput.value = color.nombre;
    });

    colorGrid.appendChild(item);
});

// =========================================
// COTIZADOR DIRECTO A WHATSAPP
// =========================================
const quoteForm = document.getElementById('quoteForm');

quoteForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const tipo = document.getElementById('tipoPedido').value;
    const color = document.getElementById('colorInput').value;
    const cantidad = document.getElementById('cantidadInput').value;
    const detalles = document.getElementById('tallasInput').value.trim();
    const telefono = document.getElementById('numeroWhatsapp').value;

    let mensaje = `Hola *El Rincón de las Poleras*, quisiera cotizar un pedido:\n\n`;
    mensaje += `👕 *Producto:* ${tipo}\n`;
    mensaje += `🎨 *Color:* ${color}\n`;
    mensaje += `🔢 *Cantidad:* ${cantidad} unidad(es)\n`;
    
    if (detalles !== "") {
        mensaje += `📝 *Tallas / Detalles:* ${detalles}\n`;
    }

    mensaje += `\n¿Me confirman disponibilidad y precio por favor?`;

    const urlWhatsapp = `https://wa.me{telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(urlWhatsapp, '_blank');
});
