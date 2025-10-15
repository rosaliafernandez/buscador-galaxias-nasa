// Seleccionamos elementos del DOM
const inputBuscar = document.getElementById('inputBuscar');
const btnBuscar = document.getElementById('btnBuscar');
const contenedor = document.getElementById('contenedor');

// Agregamos el evento al botón
btnBuscar.addEventListener('click', buscarImagenes);

// Función principal de búsqueda
async function buscarImagenes() {
  const query = inputBuscar.value.trim();

  // Validación básica
  if (!query) {
    alert('Por favor, ingresa un término de búsqueda.');
    return;
  }

  try {
    // Mostrar mensaje de carga
    contenedor.innerHTML = '<p class="text-center">Buscando imágenes...</p>';

    // Realizar la petición a la API
    const response = await fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}`);
    
    if (!response.ok) {
      throw new Error('Error en la solicitud a la API');
    }

    const data = await response.json();

    // Limpiar contenedor
    contenedor.innerHTML = '';

    // Verificar si hay resultados
    const items = data.collection?.items || [];
    if (items.length === 0) {
      contenedor.innerHTML = '<p class="text-center">No se encontraron imágenes para tu búsqueda.</p>';
      return;
    }

    // Generar tarjetas para cada resultado
    const resultados = items.map(item => {
      const dataItem = item.data[0] || {};
      const title = dataItem.title || 'Sin título';
      const description = dataItem.description || 'Sin descripción';
      const date = dataItem.date_created ? new Date(dataItem.date_created).toLocaleDateString('es-ES') : 'Fecha no disponible';
      const imageUrl = item.links && item.links[0] ? item.links[0].href : null;

      // Si no hay imagen, usar un placeholder
      const imgSrc = imageUrl ? imageUrl : 'https://via.placeholder.com/400x250?text=Sin+imagen';

      return `
        <div class="col-md-6 col-lg-4 mb-4">
          <div class="card h-100">
            <img src="${imgSrc}" class="card-img-top" alt="${title}" onerror="this.src='https://via.placeholder.com/400x250?text=Error+al+cargar'">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">${title}</h5>
              <p class="card-text flex-grow-1">${description.length > 150 ? description.substring(0, 150) + '...' : description}</p>
              <small class="text-muted">Fecha: ${date}</small>
            </div>
          </div>
        </div>
      `;
    }).join('');

    contenedor.innerHTML = `<div class="row">${resultados}</div>`;

  } catch (error) {
    console.error('Error:', error);
    contenedor.innerHTML = '<p class="text-center text-danger">Hubo un problema al cargar las imágenes. Inténtalo de nuevo.</p>';
  }
}

// Opcional: permitir búsqueda al presionar Enter
inputBuscar.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    buscarImagenes();
  }
});
