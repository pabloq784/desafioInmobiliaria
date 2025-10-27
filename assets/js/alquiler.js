const propiedades_alquiler = [
  {
    nombre: "Apartamento en el centro",
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    descripcion: "Apartamento en el corazón de la ciudad, cerca de todo.",
    ubicacion: "123 Main Street, Anytown, CA 91234",
    habitaciones: 2,
    costo: 2000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Apartamento con vista al mar",
    src: "https://images.unsplash.com/photo-1669071192880-0a94316e6e09",
    descripcion: "Hermoso apartamento con vista al mar.",
    ubicacion: "456 Ocean Avenue, Seaside Town, CA 56789",
    habitaciones: 3,
    costo: 2500,
    smoke: true,
    pets: true
  },
  {
    nombre: "Condominio moderno",
    src: "https://images.unsplash.com/photo-1567496898669-ee935f5f647a",
    descripcion: "Condominio moderno en zona residencial tranquila.",
    ubicacion: "987 Palm Street, Hillside, CA 34567",
    habitaciones: 2,
    costo: 2200,
    smoke: false,
    pets: false
  },
  {
    nombre: "Loft artístico en el centro",
    src: "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
    descripcion: "Amplio loft con estilo industrial en el centro.",
    ubicacion: "85 Artist Alley, Downtown, CA 23451",
    habitaciones: 1,
    costo: 1800,
    smoke: true,
    pets: false
  }
];

function mostrarPropiedades(container, lista) {
  container.innerHTML = "";
  lista.forEach(p => {
    container.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm">
          <img src="${p.src}" class="card-img-top" alt="${p.nombre}">
          <div class="card-body">
            <h5 class="card-title">${p.nombre}</h5>
            <p>${p.descripcion}</p>
            <p><i class="fa-solid fa-location-dot"></i> ${p.ubicacion}</p>
            <p><strong>${p.habitaciones}</strong> habitaciones</p>
            <p><strong>CLP $${p.costo.toLocaleString()}</strong></p>
            ${p.smoke
              ? '<p class="text-success"><i class="fas fa-smoking"></i> Se permite fumar</p>'
              : '<p class="text-danger"><i class="fas fa-smoking-ban"></i> No se permite fumar</p>'}
            ${p.pets
              ? '<p class="text-success"><i class="fas fa-paw"></i> Mascotas permitidas</p>'
              : '<p class="text-danger"><i class="fas fa-ban"></i> No se permiten mascotas</p>'}
          </div>
        </div>
      </div>`;
  });
}