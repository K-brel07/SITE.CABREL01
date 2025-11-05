
  const voitures = [
    { nom: "Ford Mustang", desc: "Coupé sport 2020, moteur V8", img: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=400&q=80" },
    { nom: "Tesla Model S", desc: "Berline électrique 2022, autonomie 600 km", img: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=400&q=80" },
    { nom: "BMW M3", desc: "Sedan sport 2021, 480 ch", img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=400&q=80" },
    { nom: "Audi RS6", desc: "Break performant 2022, 4.0 V8", img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=400&q=80" },
    { nom: "Porsche 911", desc: "Coupé iconique 2021, moteur flat-6", img: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=400&q=80" },
    { nom: "Mercedes-AMG GT", desc: "Supercar 2020, 523 ch", img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=400&q=80" },
    { nom: "Lamborghini Huracán", desc: "Voiture de sport 2022, 610 ch", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80" },
    { nom: "Ferrari F8", desc: "Coupé italien 2021, 720 ch", img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=400&q=80" },
    { nom: "Nissan GT-R", desc: "Sportive japonaise 2020, 570 ch", img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=400&q=80" },
    { nom: "Chevrolet Camaro", desc: "Muscle car 2021, 455 ch", img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=400&q=80" },
    { nom: "Volkswagen Golf R", desc: "Compact sport 2022, 320 ch", img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=400&q=80" },
    { nom: "Subaru WRX STI", desc: "Sedan rallye 2021, 400 ch", img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=400&q=80" }
  ];

  const grid = document.getElementById('cardGrid');
  voitures.forEach(v => {
    grid.innerHTML += `
      <div class="col-sm-6 col-md-4 col-lg-3">
        <div class="card h-100">
          <img src="${v.img}" class="card-img-top" alt="${v.nom}">
          <div class="card-body">
            <h6 class="card-title mb-1">${v.nom}</h6>
            <p class="card-text small text-muted">${v.desc}</p>
          </div>
        </div>
      </div>
    `;
  });
