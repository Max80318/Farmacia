class Producto {
  constructor(nombre, descripcion, imagen, precio) {
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.imagen = imagen;
    this.precio = precio;
  }
}

const medicinas = [
  new Producto("Paracetamol 500mg", "Analgésico y antipirético. Alivia el dolor y la fiebre.", "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=250&fit=crop", 25.00),
  new Producto("Ibuprofeno 400mg", "Antiinflamatorio no esteroideo. Eficaz contra dolores musculares.", "https://images.unsplash.com/photo-1550572017-4fcdbb59cc32?q=80&w=739&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 35.00),
  new Producto("Loratadina 10mg", "Antihistamínico para alergias estacionales.", "https://media.istockphoto.com/id/1343262408/photo/generic-box-of-loratadine-or-allergy-relief-pills-white-background.webp?s=1024x1024&w=is&k=20&c=x75uxkCF2F6hRK9VdCQ6PMahz9mObJDY6euAYTLi5_A=", 18.50),
  new Producto("Omeprazol 20mg", "Inhibidor de la bomba de protones. Trata acidez y reflujo.", "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=250&fit=crop", 40.00),
  new Producto("Amoxicilina 500mg", "Antibiótico de amplio espectro.", "https://media.istockphoto.com/id/2096790710/photo/generic-box-and-amoxicillin-antibiotic-pills-white-background.webp?s=1024x1024&w=is&k=20&c=OqKECl2aMIlLCHdG08w1wb4_nUFaZ_JXcaSX-C8Ateg=", 55.00),
  new Producto("Vitamina C 1000mg", "Refuerza el sistema inmunológico.", "https://images.unsplash.com/photo-1729701028046-2bd5b736a6d7?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 12.00),
  new Producto("Aspirina 100mg", "Antiagregante plaquetario y analgésico.", "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&h=250&fit=crop", 20.00),
  new Producto("Salbutamol Inhalador", "Broncodilatador para el asma.", "https://plus.unsplash.com/premium_photo-1680221452773-afa36111db5b?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 75.00),
  new Producto("Metformina 850mg", "Antidiabético oral. Controla la glucosa.", "https://images.unsplash.com/photo-1630094539465-9838f369f766?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 30.00),
  new Producto("Insulina Glargina", "Insulina de acción prolongada.", "https://images.unsplash.com/photo-1745940369366-330f0159720d?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 120.00)
];

const articulos = [
  new Producto("Cepillo Dental Oral-B", "Cerdas suaves, mango ergonómico.", "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=250&fit=crop", 8.99),
  new Producto("Pasta Dental Colgate", "Triple acción: blanquea, protege, refresca.", "https://images.unsplash.com/photo-1612705166546-641e59cef326?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 12.50),
  new Producto("Peine Antiestático", "Peine de carbono, evita el frizz.", "https://images.unsplash.com/photo-1655210909079-633c5de482ca?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 5.75),
  new Producto("Chupete Bebé", "Chupete de silicona ortodóntico.", "https://images.unsplash.com/photo-1707006049284-14916dc80160?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 4.25),
  new Producto("Toallitas Húmedas", "Para bebé, suaves y sin alcohol.", "https://images.unsplash.com/photo-1633265484557-e298493cb162?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 15.00),
  new Producto("Jabón Líquido Antibacterial", "Elimina el 99.9% de gérmenes.", "https://images.unsplash.com/photo-1711917331088-da9c7a1634a4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 9.99),
  new Producto("Vendas Elásticas", "Soporte para articulaciones.", "https://images.unsplash.com/photo-1684248655527-46bee8e79029?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 6.50),
  new Producto("Termómetro Digital", "Lectura rápida en 10 segundos.", "https://plus.unsplash.com/premium_photo-1669898193565-33cfeaa58eb9?q=80&w=1015&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 22.00),
  new Producto("Alcohol en Gel", "Desinfección instantánea de manos.", "https://images.unsplash.com/photo-1598033594208-5b9d61d5df3c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 11.25),
  new Producto("Crema Hidratante", "Para piel seca, con vitamina E.", "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=250&fit=crop", 18.75)
];


function cargarProductos(listaProductos, contenedorId) {
  const container = document.getElementById(contenedorId);
  if (!container) return;
  container.innerHTML = '';

  listaProductos.forEach(prod => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy">
      <div class="product-card__body">
        <h3>${prod.nombre}</h3>
        <p class="price">Q${prod.precio.toFixed(2)}</p>
        <button class="btn-detalle">Ver detalles</button>
      </div>
    `;
    card.querySelector('.btn-detalle').addEventListener('click', () => abrirModal(prod));
    container.appendChild(card);
  });
}

function abrirModal(producto) {
  const modal = document.getElementById('modal');
  const modalContent = document.getElementById('modal-content');

  // RADAR: Esto debe aparecer en tu pestaña Console
  console.log("✅ abriendo modal del producto:", producto.nombre);

  if (!modalContent) {
     console.error("❌ No existe el id modal-content en el HTML");
     return;
  }

  modalContent.innerHTML = `
    <span class="modal-close">×</span>
    <img src="${producto.imagen}" alt="${producto.nombre}">
    <h3>${producto.nombre}</h3>
    <p>${producto.descripcion}</p>
    <p class="price">Precio: Q${producto.precio.toFixed(2)}</p>
    <button class="btn-comprar" id="btn-iniciar-compra">Comprar</button>
  `;

  modal.classList.add('active');

  // Eventos de botones
  const btnClose = modalContent.querySelector('.modal-close');
  if(btnClose) {
      btnClose.addEventListener('click', () => modal.classList.remove('active'));
  }

  const btnCompra = document.getElementById('btn-iniciar-compra');
  if(btnCompra) {
      btnCompra.addEventListener('click', () => mostrarFormulario(producto));
  }
}

/** Muestra el formulario de compra dentro del modal */
function mostrarFormulario(producto) {
  const modalContent = document.getElementById('modal-content');
  modalContent.innerHTML = `
    <span class="modal-close">&times;</span>
    <h3>Completar compra</h3>
    <p><strong>${producto.nombre}</strong> – Q${producto.precio.toFixed(2)}</p>
    <form id="form-compra">
      <div class="form-group">
        <label>Nombre completo</label>
        <input type="text" id="nombre" required>
      </div>
      <div class="form-group">
        <label>Correo electrónico</label>
        <input type="email" id="email" required>
      </div>
      <div class="form-group">
        <label>Teléfono</label>
        <input type="tel" id="telefono" required>
      </div>
      <div class="total">Total a pagar: Q${producto.precio.toFixed(2)}</div>
      <button type="submit" class="btn-comprar">Confirmar compra</button>
    </form>
  `;

  document.querySelector('.modal-close').addEventListener('click', () => document.getElementById('modal').classList.remove('active'));

document.getElementById('form-compra').addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    
    if (!nombre || !email || !telefono) {
      alert('Por favor complete todos los campos.');
      return;
    }
    
    // 1. Abre una ventana en blanco para imprimir
    const ventanaImpresion = window.open('', '_blank', 'height=600,width=800');

    // 2. Escribe el HTML del "ticket" en esa ventana nueva
    ventanaImpresion.document.write(`
      <html>
        <head>
          <title>Comprobante de Compra</title>
          <style>
            body { font-family: sans-serif; padding: 40px; line-height: 1.6; }
            .container { max-width: 600px; margin: 0 auto; border: 1px solid #ccc; padding: 20px; }
            h1 { text-align: center; color: #333; }
            .detalle { background: #f9f9f9; padding: 15px; margin: 15px 0; border-radius: 5px; }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>Resumen de Pedido</h1>
            <hr>
            <div class="detalle">
              <h3>Datos del Cliente</h3>
              <p><strong>Nombre:</strong> ${nombre}</p>
              <p><strong>Correo Electrónico:</strong> ${email}</p>
              <p><strong>Teléfono:</strong> ${telefono}</p>
            </div>
            <div class="detalle">
              <h3>Detalles del Producto</h3>
              <p><strong>Producto:</strong> ${producto.nombre}</p>
              <p><strong>Descripción:</strong> ${producto.descripcion}</p>
              <p><strong>Precio:</strong> Q${producto.precio.toFixed(2)}</p>
            </div>
            <hr>
            <h2 style="text-align: right;">Total Pagado: Q${producto.precio.toFixed(2)}</h2>
          </div>
        </body>
      </html>
    `);

    ventanaImpresion.document.close(); 
  
    ventanaImpresion.focus();
    ventanaImpresion.print();
    ventanaImpresion.close();

    document.getElementById('modal').classList.remove('active');
    alert('✅ ¡Compra procesada y ticket generado exitosamente!');
  });
}


function iniciarCarrusel() {
  const slidesContainer = document.querySelector('.carousel__slides');
  if (!slidesContainer) return;
  const slides = slidesContainer.querySelectorAll('img');
  const btnPrev = document.querySelector('.carousel__btn--prev');
  const btnNext = document.querySelector('.carousel__btn--next');
  let index = 0;
  const total = slides.length;

  function updateSlide() {
    slidesContainer.style.transform = `translateX(-${index * 100}%)`;
  }

  btnPrev?.addEventListener('click', () => {
    index = (index - 1 + total) % total;
    updateSlide();
  });
  btnNext?.addEventListener('click', () => {
    index = (index + 1) % total;
    updateSlide();
  });

  // Auto‑avance cada 5 segundos
  setInterval(() => {
    index = (index + 1) % total;
    updateSlide();
  }, 5000);
}

// ==========================================
// CAMBIO DE TEMA (3 temas)
// ==========================================
function setupThemeSwitcher() {
  const btn = document.getElementById('theme-btn');
  if (!btn) return;

  // Cargar tema guardado
  const temaGuardado = localStorage.getItem('paramax-theme') || '1';
  document.body.classList.add(`theme-${temaGuardado}`);
  let current = parseInt(temaGuardado);

  btn.addEventListener('click', () => {
    document.body.classList.remove(`theme-${current}`);
    current = (current % 3) + 1; // ciclo 1 -> 2 -> 3 -> 1
    document.body.classList.add(`theme-${current}`);
    localStorage.setItem('paramax-theme', current);
    btn.textContent = `Tema ${current}`;
  });

  btn.textContent = `Tema ${current}`;
}

// ==========================================
// INICIALIZACIÓN SEGÚN LA PÁGINA
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Configurar tema (común a todas las páginas)
  setupThemeSwitcher();

  // Cargar productos si existe el contenedor
  if (document.getElementById('medicinas-container')) {
    cargarProductos(medicinas, 'medicinas-container');
  }
  if (document.getElementById('articulos-container')) {
    cargarProductos(articulos, 'articulos-container');
  }

  // Iniciar carrusel si existe
  iniciarCarrusel();

  // Cerrar modal al hacer clic fuera
  const modal = document.getElementById('modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });
  }
});