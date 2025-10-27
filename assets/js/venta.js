const propiedades_venta = [
  {
    nombre: "Apartamento de lujo en zona exclusiva",
    src: "https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg",
    descripcion: "Apartamento de lujo en una zona residencial exclusiva.",
    ubicacion: "123 Luxury Lane, Prestige Suburb, CA 45678",
    habitaciones: 4,
    costo: 5000,
    smoke: false,
    pets: false
  },
  {
    nombre: "Apartamento acogedor en la montaña",
    src: "https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg",
    descripcion: "Acogedor apartamento con vistas a la montaña.",
    ubicacion: "789 Mountain Road, Summit Peaks, CA 23456",
    habitaciones: 2,
    costo: 1200,
    smoke: true,
    pets: true
  },
  {
    nombre: "Penthouse con terraza panorámica",
    src: "https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg",
    descripcion: "Penthouse con terraza y vistas espectaculares.",
    ubicacion: "567 Skyline Avenue, Skyview City, CA 56789",
    habitaciones: 3,
    costo: 4500,
    smoke: false,
    pets: true
  },
  {
    nombre: "Casa familiar con jardín",
    src: "https://cdn.homedit.com/wp-content/uploads/2014/06/front-yard-flower-beds.jpg",
    descripcion: "Casa amplia con hermoso jardín y garaje.",
    ubicacion: "45 Green Park, Sunnyville, CA 77890",
    habitaciones: 5,
    costo: 3200,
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