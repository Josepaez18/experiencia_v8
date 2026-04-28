/* ============================================
   PAGES - Colombia Experiencia Turística
   Todas las páginas con 6 ciudades colombianas
   ============================================ */

// ════════════════════════════════════════
// HOME PAGE
// ════════════════════════════════════════
function renderHome() {
  const cities = DataStore.getCities();
  const tours = DataStore.getTours().slice(0, 3);
  const testimonials = DataStore.getTestimonials();

  UI.render(`
    <!-- HERO -->
    <section class="hero" id="hero-section">
      <div class="hero-bg">
        <img src="images/hotel-hero.png" alt="Colombia Experiencia Turística" />
      </div>
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="hero-tag"><span>🇨🇴</span> Descubre Colombia</div>
        <h1>Vive la Experiencia<br><span>Colombia Turística</span></h1>
        <p class="hero-desc">Explora 6 destinos mágicos: Barranquilla, Cartagena, Santa Marta, Medellín, Montería y San Antero. Festividades únicas, hospedaje premium y tours inolvidables.</p>
        <div class="hero-cta">
          <a href="#/destinos" class="btn btn-primary btn-xl" id="hero-cities-btn">🗺️ Explorar Destinos</a>
          <a href="#/tours" class="btn btn-ghost btn-xl" id="hero-tours-btn">🎭 Ver Tours</a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><div class="number">6</div><div class="label">Destinos</div></div>
          <div class="hero-stat"><div class="number">12+</div><div class="label">Festividades</div></div>
          <div class="hero-stat"><div class="number">4.9</div><div class="label">Calificación</div></div>
        </div>
      </div>
    </section>

    <!-- CITIES SECTION -->
    <section class="section" style="background: var(--white);" id="cities-section">
      <div class="container">
        <h2 class="section-title" data-animate>Nuestros Destinos</h2>
        <p class="section-subtitle" data-animate>6 destinos colombianos llenos de cultura, historia y festividades</p>
        <div class="cities-grid">
          ${cities.map((city, i) => `
            <a href="#/destinos/${city.id}" class="city-card" data-animate style="animation-delay: ${i * 0.15}s">
              <div class="city-card-bg" style="background: ${city.gradient}; position: relative; overflow: hidden;">
                <img src="${getCityImage(city.id, city.image)}" alt="${city.name}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.6;" loading="lazy" onerror="this.style.display='none'" />
                <span class="city-emoji" style="position:relative;z-index:1;">${city.emoji}</span>
                <button onclick="event.preventDefault();event.stopPropagation();editCityImage('${city.id}',this)" class="img-edit-btn" title="Cambiar imagen">✏️</button>
              </div>
              <div class="city-card-body">
                <h3>${city.name}</h3>
                <p>${city.slogan}</p>
                <div class="city-festivals-count">
                  <span>🎉 ${city.festivals.length} festividades</span>
                  <span class="city-arrow">→</span>
                </div>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- FEATURES -->
    <section class="section features" id="features-section">
      <div class="container">
        <h2 class="section-title" data-animate>¿Por Qué Viajar Con Nosotros?</h2>
        <p class="section-subtitle" data-animate>La mejor plataforma para vivir Colombia</p>
        <div class="features-grid">
          <div class="feature-card feature-card--photo" data-animate style="--feat-img: url('https://images.openai.com/static-rsc-4/u04RAlsoBTdp03ItchZzWEbh0-Mz1JwirE9Kf4X8YXshY6-x0vAtScXn0nsdrupW-MFZ8XliGfs_dym68UVE8rd8eEv9RCjrRYrf4IS18Q4i89IXCAnKTskUKVqK7P35BQbJfEJVwZBc-HA4al8bjwUOCW6l_6OLjf5cTiXsoelyqu1MeEKaWD14sOborkk_?purpose=fullsize');">
            <div class="feature-card__overlay"></div>
            <div class="feature-card__content">
              <div class="feature-icon-v2"><span>🎭</span></div>
              <h3>Festividades Auténticas</h3>
              <p>Vive el Carnaval de Barranquilla, la Feria de las Flores y más festividades declaradas patrimonio.</p>
            </div>
          </div>
          <div class="feature-card feature-card--photo" data-animate style="--feat-img: url('https://blog.properati.com.co/wp-content/uploads/2021/02/GettyImages-1148861090-1024x681.jpg');">
            <div class="feature-card__overlay"></div>
            <div class="feature-card__content">
              <div class="feature-icon-v2"><span>🏰</span></div>
              <h3>Historia y Cultura</h3>
              <p>Desde las murallas de Cartagena hasta la Ciudad Perdida de Santa Marta.</p>
            </div>
          </div>
          <div class="feature-card feature-card--photo" data-animate style="--feat-img: url('https://luxuryatlantistour.com/wp-content/uploads/2021/03/naranjo8.jpg');">
            <div class="feature-card__overlay"></div>
            <div class="feature-card__content">
              <div class="feature-icon-v2"><span>🌺</span></div>
              <h3>Experiencias Únicas</h3>
              <p>Tours diseñados por locales que conocen cada rincón de su ciudad.</p>
            </div>
          </div>
          <div class="feature-card feature-card--photo" data-animate style="--feat-img: url('https://a0.muscache.com/im/pictures/hosting/Hosting-799223070929158906/original/e737318b-98bb-46e5-83c6-9f7563ce56e1.jpeg');">
            <div class="feature-card__overlay"></div>
            <div class="feature-card__content">
              <div class="feature-icon-v2"><span>✨</span></div>
              <h3>Hospedaje Premium</h3>
              <p>Desde eco-lodges en la Sierra Nevada hasta suites coloniales en Cartagena.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURED TOURS -->
    <section class="section" style="background: var(--neutral-100);" id="tours-section">
      <div class="container">
        <h2 class="section-title" data-animate>Tours Destacados</h2>
        <p class="section-subtitle" data-animate>Las mejores experiencias en cada ciudad</p>
        <div class="tours-grid">
          ${tours.map((tour, i) => {
    const city = DataStore.getCity(tour.city);
    return renderTourCard(tour, i, city);
  }).join('')}
        </div>
        <div style="text-align: center; margin-top: var(--space-2xl);" data-animate>
          <a href="#/tours" class="btn btn-secondary btn-lg">Explorar Todos los Tours →</a>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section testimonials" id="testimonials-section">
      <div class="container">
        <h2 class="section-title" data-animate>Lo Que Dicen Nuestros Viajeros</h2>
        <p class="section-subtitle" data-animate>Historias reales de aventuras por Colombia</p>
        <div class="testimonials-grid">
          ${testimonials.map((t, i) => `
            <div class="testimonial-card" data-animate style="animation-delay: ${i * 0.15}s">
              <div class="stars" style="margin-bottom: var(--space-md);">${'★'.repeat(t.rating)}</div>
              <p class="testimonial-quote">"${t.text}"</p>
              <div class="testimonial-author">
                <div class="testimonial-avatar">${t.initials}</div>
                <div>
                  <div class="testimonial-name">${t.name}</div>
                  <div class="testimonial-location">📍 ${t.location}</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section cta-section" id="cta-section">
      <div class="container" style="position: relative; z-index: 1;">
        <h2 class="section-title" data-animate>¿Listo Para Descubrir Colombia?</h2>
        <p class="section-subtitle" data-animate>Reserva ahora y vive las festividades más espectaculares del país</p>
        <div data-animate style="display: flex; gap: var(--space-md); justify-content: center; flex-wrap: wrap;">
          <a href="#/destinos" class="btn btn-lg" style="background: white; color: var(--primary); font-weight: 700;">Explorar Destinos</a>
          <a href="#/tours" class="btn btn-ghost btn-lg">Ver Tours</a>
        </div>
      </div>
    </section>
  `);
  document.getElementById('navbar').classList.remove('scrolled');
}


// ════════════════════════════════════════
// DESTINATIONS PAGE
// ════════════════════════════════════════
function renderDestinos() {
  const cities = DataStore.getCities();

  UI.render(`
    <div class="page-header">
      <div class="container">
        <div class="breadcrumb"><a href="#/">Inicio</a><span>›</span><span>Destinos</span></div>
        <h1>Destinos en Colombia 🇨🇴</h1>
        <p>6 ciudades increíbles, cada una con su propia magia y festividades</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        ${cities.map((city, i) => `
          <div class="city-detail-card" data-animate style="animation-delay: ${i * 0.1}s">
            <div class="city-detail-visual" style="background: ${city.gradient}; position: relative; overflow: hidden;">
              <img src="${getCityImage(city.id, city.image)}" alt="${city.name}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.55;" loading="lazy" onerror="this.style.display='none'" />
              <button onclick="editCityImage('${city.id}',this)" class="img-edit-btn" title="Cambiar imagen">✏️</button>
              <span class="city-detail-emoji" style="position:relative;z-index:1;">${city.emoji}</span>
              <h2 style="position:relative;z-index:1;">${city.name}</h2>
              <p style="position:relative;z-index:1;">${city.slogan}</p>
            </div>
            <div class="city-detail-content">
              <p class="city-description">${city.description}</p>
              <h3 style="margin: var(--space-lg) 0 var(--space-md); font-family: var(--font-ui); font-size: var(--fs-md);">🎉 Festividades Principales</h3>
              <div class="festival-list">
                ${city.festivals.map(f => `
                  <div class="festival-item">
                    <span class="festival-emoji">${f.emoji}</span>
                    <div>
                      <strong>${f.name}</strong>
                      <span class="festival-date">📅 ${f.date}</span>
                    </div>
                  </div>
                `).join('')}
              </div>
              <div style="display: flex; gap: var(--space-md); margin-top: var(--space-xl); flex-wrap: wrap;">
                <a href="#/destinos/${city.id}" class="btn btn-primary btn-sm">Ver Ciudad Completa</a>
                <a href="#/rooms?city=${city.id}" class="btn btn-secondary btn-sm">🏨 Hospedaje</a>
                <a href="#/tours?city=${city.id}" class="btn btn-secondary btn-sm">🗺️ Tours</a>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `);
  document.getElementById('navbar').classList.add('scrolled');
}


// ════════════════════════════════════════
// CITY DETAIL PAGE
// ════════════════════════════════════════
function renderCityDetail(params) {
  const city = DataStore.getCity(params.id);
  if (!city) { Router.navigate('#/destinos'); return; }

  const rooms = DataStore.getRoomsByCity(city.id);
  const tours = DataStore.getToursByCity(city.id);

  UI.render(`
    <!-- City Hero -->
    <div class="city-hero" style="background: ${city.gradient}; position: relative; overflow: hidden;">
      <img src="${getCityImage(city.id, city.image)}" alt="${city.name}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.45;" loading="eager" onerror="this.style.display='none'" />
      <button onclick="editCityImage('${city.id}',this)" class="img-edit-btn" style="top:12px;right:12px;" title="Cambiar imagen de ciudad">✏️</button>
      <div class="container">
        <div class="breadcrumb" style="justify-content: flex-start;">
          <a href="#/" style="color: rgba(255,255,255,0.7);">Inicio</a><span style="color: rgba(255,255,255,0.5);">›</span>
          <a href="#/destinos" style="color: rgba(255,255,255,0.7);">Destinos</a><span style="color: rgba(255,255,255,0.5);">›</span>
          <span style="color: white;">${city.name}</span>
        </div>
        <div class="city-hero-content">
          <span style="font-size: 4rem;">${city.emoji}</span>
          <h1 style="color: white; font-size: var(--fs-4xl); margin: var(--space-md) 0;">${city.name}</h1>
          <p style="color: rgba(255,255,255,0.85); font-size: var(--fs-lg); max-width: 600px;">${city.slogan}</p>
        </div>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <!-- Description -->
        <div style="max-width: 800px; margin: 0 auto var(--space-4xl); text-align: center;" data-animate>
          <p style="font-size: var(--fs-md); color: var(--neutral-600); line-height: var(--lh-relaxed);">${city.description}</p>
        </div>

        <!-- LANDMARKS -->
        ${city.landmarks && city.landmarks.length > 0 ? `
        <h2 class="section-title" data-animate>📍 Lugares Imperdibles de ${city.name}</h2>
        <p class="section-subtitle" data-animate>Los sitios más emblemáticos que no puedes dejar de visitar</p>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: var(--space-xl); margin-bottom: var(--space-4xl);">
          ${city.landmarks.map((lm, i) => `
            <div class="card" data-animate style="animation-delay: ${i * 0.12}s; overflow:hidden;">
              <div style="height:180px; overflow:hidden; position:relative; background: ${city.gradient};">
                <img src="${getLandmarkImage(city.id, i, lm.image)}" alt="${lm.name}" style="width:100%;height:100%;object-fit:cover;" loading="lazy" onerror="this.style.display='none'" />
                <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.55),transparent);"></div>
                <span style="position:absolute;bottom:12px;left:14px;font-size:1.8rem;">${lm.emoji}</span>
                <button onclick="editLandmarkImage('${city.id}', ${i}, this)" class="img-edit-btn" title="Cambiar imagen">✏️</button>
              </div>
              <div class="card-body">
                <h3 class="card-title" style="font-size:var(--fs-md);">${lm.name}</h3>
                <p class="card-text" style="color:var(--neutral-600);font-size:var(--fs-sm);line-height:var(--lh-relaxed);">${lm.description}</p>
              </div>
              <div class="card-footer" style="border-top:1px solid var(--neutral-100);">
                <span style="font-size:var(--fs-xs);color:${city.color};font-weight:600;">📍 ${city.name}</span>
              </div>
            </div>
          `).join('')}
        </div>
        ` : ''}

        <!-- FESTIVALS -->
        <h2 class="section-title" data-animate>🎉 Festividades de ${city.name}</h2>
        <p class="section-subtitle" data-animate>Tradiciones y celebraciones que hacen única a esta ciudad</p>

        <div class="festivals-grid">
          ${city.festivals.map((f, i) => `
            <div class="festival-card" data-animate style="animation-delay: ${i * 0.15}s; border-left: 4px solid ${city.color};">
              <div class="festival-header">
                <span class="festival-big-emoji">${f.emoji}</span>
                <div>
                  <h3 style="font-family: var(--font-ui); font-size: var(--fs-lg);">${f.name}</h3>
                  <span class="badge badge-primary">📅 ${f.date}</span>
                </div>
              </div>
              <p style="color: var(--neutral-600); line-height: var(--lh-relaxed); margin: var(--space-lg) 0;">${f.description}</p>
              <h4 style="font-family: var(--font-ui); font-size: var(--fs-sm); color: var(--neutral-700); margin-bottom: var(--space-sm);">✨ Lo más destacado:</h4>
              <div class="festival-highlights">
                ${f.highlights.map(h => `<span class="highlight-tag">${h}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <!-- ROOMS -->
        <h2 class="section-title" style="margin-top: var(--space-4xl);" data-animate>🏨 Hospedaje en ${city.name}</h2>
        <p class="section-subtitle" data-animate>Las mejores opciones para tu estadía</p>
        <div class="rooms-grid">
          ${rooms.map((room, i) => renderRoomCard(room, i)).join('')}
        </div>

        <!-- TOURS -->
        <h2 class="section-title" style="margin-top: var(--space-4xl);" data-animate>🗺️ Tours en ${city.name}</h2>
        <p class="section-subtitle" data-animate>Experiencias diseñadas por locales</p>
        <div class="tours-grid">
          ${tours.map((tour, i) => renderTourCard(tour, i, city)).join('')}
        </div>
      </div>
    </section>
  `);
  document.getElementById('navbar').classList.add('scrolled');
}


// ════════════════════════════════════════
// ROOMS PAGE
// ════════════════════════════════════════
function renderRooms() {
  const rooms = DataStore.getRooms();
  const cities = DataStore.getCities();

  UI.render(`
    <div class="page-header">
      <div class="container">
        <div class="breadcrumb"><a href="#/">Inicio</a><span>›</span><span>Habitaciones</span></div>
        <h1>Hospedaje en Colombia</h1>
        <p>Encuentra el espacio perfecto en cada ciudad</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="tabs">
          <button class="tab-btn active" onclick="filterRoomsByCity('all', this)">Todas</button>
          ${cities.map(c => `<button class="tab-btn" onclick="filterRoomsByCity('${c.id}', this)">${c.emoji} ${c.name}</button>`).join('')}
        </div>
        <div class="rooms-grid" id="rooms-list">
          ${rooms.map((room, i) => renderRoomCard(room, i)).join('')}
        </div>
      </div>
    </section>
  `);
  document.getElementById('navbar').classList.add('scrolled');
}

function renderRoomCard(room, i = 0) {
  const city = DataStore.getCity(room.city);
  return `
    <div class="card room-card" data-animate data-city="${room.city}" data-price="${room.price}" style="animation-delay: ${i * 0.1}s">
      <div class="card-img">
        <img src="${room.image}" alt="${room.type}" loading="lazy" onerror="this.style.display='none';this.parentElement.style.background='var(--gradient-primary)'" />
        <span class="card-badge">${room.badge}</span>
        <span class="card-favorite" onclick="event.stopPropagation(); this.classList.toggle('active'); this.innerHTML = this.classList.contains('active') ? '♥' : '♡'">♡</span>
        <button onclick="event.stopPropagation();editRoomImage(${room.id},this)" class="img-edit-btn" title="Cambiar imagen">✏️</button>
      </div>
      <div class="card-body">
        <div class="card-category">${city ? '📍 ' + city.name : 'Alojamiento'}</div>
        <h3 class="card-title">${room.type}</h3>
        <p class="card-text">${room.description.substring(0, 100)}...</p>
        <div class="room-amenities">
          ${room.amenities.slice(0, 3).map(a => `<span class="room-amenity">${a}</span>`).join('')}
        </div>
        <div class="card-meta">
          <span class="card-meta-item">👥 ${room.capacity}</span>
          <span class="card-meta-item">📐 ${room.size}m²</span>
          <span class="card-meta-item">${UI.renderStars(room.rating)}</span>
        </div>
      </div>
      <div class="card-footer">
        <div class="card-price"><span class="amount">$${room.price}</span><span class="period">/ noche</span></div>
        <a href="#/rooms/${room.id}" class="btn btn-primary btn-sm">Ver Detalle</a>
      </div>
    </div>
  `;
}

function filterRoomsByCity(cityId, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.room-card').forEach(card => {
    card.style.display = (cityId === 'all' || card.dataset.city === cityId) ? '' : 'none';
  });
}


// ════════════════════════════════════════
// ROOM DETAIL
// ════════════════════════════════════════
function renderRoomDetail(params) {
  const room = DataStore.getRoom(params.id);
  if (!room) { Router.navigate('#/rooms'); return; }
  const city = DataStore.getCity(room.city);
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  UI.render(`
    <section class="room-detail">
      <div class="container">
        <div class="breadcrumb" style="justify-content: flex-start; margin-bottom: var(--space-xl);">
          <a href="#/">Inicio</a><span>›</span><a href="#/rooms">Habitaciones</a><span>›</span>
          ${city ? `<a href="#/destinos/${city.id}">${city.name}</a><span>›</span>` : ''}
          <span>${room.type}</span>
        </div>
        <div class="room-detail-grid">
          <div>
            <div class="room-gallery"><img src="${room.image}" alt="${room.type}" /></div>
            <div style="margin-top: var(--space-2xl);">
              ${city ? `<span class="badge badge-primary" style="margin-bottom: var(--space-md);">📍 ${city.name} - ${city.slogan}</span>` : ''}
              <h1 style="margin: var(--space-sm) 0 var(--space-md);">${room.type}</h1>
              <p class="room-description">${room.description}</p>
              <h2 style="font-size: var(--fs-xl); margin: var(--space-xl) 0 var(--space-lg);">Amenidades</h2>
              <div class="amenities-list">
                ${room.amenities.map(a => `<div class="amenity-item"><span>${a.split(' ')[0]}</span> ${a.split(' ').slice(1).join(' ')}</div>`).join('')}
              </div>
              <div class="card-meta" style="font-size: var(--fs-sm); margin-top: var(--space-lg);">
                <span class="card-meta-item">👥 ${room.capacity} personas</span>
                <span class="card-meta-item">📐 ${room.size}m²</span>
                <span class="card-meta-item">${UI.renderStars(room.rating)} ${room.rating} (${room.reviews} reseñas)</span>
              </div>
            </div>
          </div>
          <div class="booking-form-card">
            <h3>📋 Reservar Habitación</h3>
            <div class="card-price" style="text-align: center; margin-bottom: var(--space-xl);">
              <span class="amount" style="font-size: var(--fs-3xl);">$${room.price}</span><span class="period">/ noche</span>
            </div>
            <form onsubmit="handleRoomBooking(event, ${room.id})" id="booking-form">
              <div class="form-group"><label class="form-label">Check-in</label><input type="date" class="form-input" id="booking-checkin" value="${today}" min="${today}" required /></div>
              <div class="form-group"><label class="form-label">Check-out</label><input type="date" class="form-input" id="booking-checkout" value="${tomorrow}" min="${tomorrow}" required /></div>
              <div class="form-group"><label class="form-label">Huéspedes</label>
                <select class="form-input" id="booking-guests">${Array.from({ length: room.capacity }, (_, i) => `<option value="${i + 1}">${i + 1} ${i === 0 ? 'Huésped' : 'Huéspedes'}</option>`).join('')}</select>
              </div>
              <div style="background: var(--neutral-50); border-radius: var(--radius-lg); padding: var(--space-md); margin-bottom: var(--space-lg);">
                <div style="display: flex; justify-content: space-between; font-size: var(--fs-sm); color: var(--neutral-600); margin-bottom: var(--space-xs);"><span>$${room.price} × <span id="nights-count">1</span> noches</span><span id="subtotal">$${room.price}</span></div>
                <div style="display: flex; justify-content: space-between; font-size: var(--fs-sm); color: var(--neutral-600); margin-bottom: var(--space-sm);"><span>Impuestos (19%)</span><span id="taxes">$${(room.price * 0.19).toFixed(0)}</span></div>
                <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: var(--fs-md); padding-top: var(--space-sm); border-top: 1px solid var(--neutral-200);"><span>Total</span><span id="total" style="color: var(--primary);">$${(room.price * 1.19).toFixed(0)}</span></div>
              </div>
              <button type="submit" class="btn btn-primary btn-lg btn-full">✓ Confirmar Reserva</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `);
  const checkinEl = document.getElementById('booking-checkin');
  const checkoutEl = document.getElementById('booking-checkout');
  const updatePrice = () => {
    const nights = Math.max(1, Math.ceil((new Date(checkoutEl.value) - new Date(checkinEl.value)) / 86400000));
    document.getElementById('nights-count').textContent = nights;
    const sub = room.price * nights;
    document.getElementById('subtotal').textContent = `$${sub}`;
    document.getElementById('taxes').textContent = `$${(sub * 0.19).toFixed(0)}`;
    document.getElementById('total').textContent = `$${(sub * 1.19).toFixed(0)}`;
  };
  checkinEl.addEventListener('change', updatePrice);
  checkoutEl.addEventListener('change', updatePrice);
  document.getElementById('navbar').classList.add('scrolled');
}


// ════════════════════════════════════════
// TOURS PAGE
// ════════════════════════════════════════
function renderTours() {
  const tours = DataStore.getTours();
  const cities = DataStore.getCities();

  UI.render(`
    <div class="page-header">
      <div class="container">
        <div class="breadcrumb"><a href="#/">Inicio</a><span>›</span><span>Tours</span></div>
        <h1>Tours y Experiencias</h1>
        <p>Aventuras únicas en cada ciudad colombiana</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="tabs">
          <button class="tab-btn active" onclick="filterToursByCity('all', this)">Todos</button>
          ${cities.map(c => `<button class="tab-btn" onclick="filterToursByCity('${c.id}', this)">${c.emoji} ${c.name}</button>`).join('')}
        </div>
        <div class="tours-grid" id="tours-list">
          ${tours.map((tour, i) => {
    const city = DataStore.getCity(tour.city);
    return renderTourCard(tour, i, city);
  }).join('')}
        </div>
      </div>
    </section>
  `);
  document.getElementById('navbar').classList.add('scrolled');
}

function renderTourCard(tour, i = 0, city = null) {
  return `
    <div class="card tour-card" data-animate data-city="${tour.city}" data-category="${tour.category}" style="animation-delay: ${i * 0.1}s">
      <div class="card-img">
        <img src="${tour.image}" alt="${tour.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.style.background='var(--gradient-primary)'" />
        <span class="card-badge">${tour.category}</span>
        <button onclick="event.stopPropagation();editTourImage(${tour.id},this)" class="img-edit-btn" title="Cambiar imagen">✏️</button>
      </div>
      <div class="card-body">
        <div class="card-category">${city ? '📍 ' + city.name : tour.category}</div>
        <h3 class="card-title">${tour.name}</h3>
        <p class="card-text">${tour.description.substring(0, 90)}...</p>
        <div class="tour-info">
          <span class="tour-info-item">⏱️ ${tour.duration}</span>
          <span class="tour-info-item">📊 ${tour.difficulty}</span>
          <span class="tour-info-item">👥 Max ${tour.maxPeople}</span>
        </div>
      </div>
      <div class="card-footer">
        <div class="card-price"><span class="amount">$${tour.price}</span><span class="period">/ persona</span></div>
        <a href="#/tours/${tour.id}" class="btn btn-primary btn-sm">Reservar</a>
      </div>
    </div>
  `;
}

function filterToursByCity(cityId, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.tour-card').forEach(card => {
    card.style.display = (cityId === 'all' || card.dataset.city === cityId) ? '' : 'none';
  });
}


// ════════════════════════════════════════
// TOUR DETAIL
// ════════════════════════════════════════
function renderTourDetail(params) {
  const tour = DataStore.getTour(params.id);
  if (!tour) { Router.navigate('#/tours'); return; }
  const city = DataStore.getCity(tour.city);

  UI.render(`
    <section class="room-detail">
      <div class="container">
        <div class="breadcrumb" style="justify-content: flex-start; margin-bottom: var(--space-xl);">
          <a href="#/">Inicio</a><span>›</span><a href="#/tours">Tours</a><span>›</span>
          ${city ? `<a href="#/destinos/${city.id}">${city.name}</a><span>›</span>` : ''}
          <span>${tour.name}</span>
        </div>
        <div class="room-detail-grid">
          <div>
            <div class="room-gallery"><img src="${tour.image}" alt="${tour.name}" /></div>
            <div style="margin-top: var(--space-2xl);">
              ${city ? `<span class="badge badge-primary" style="margin-bottom: var(--space-md);">📍 ${city.name}</span>` : ''}
              <h1 style="margin: var(--space-sm) 0 var(--space-md);">${tour.name}</h1>
              <div class="card-meta" style="margin-bottom: var(--space-xl); font-size: var(--fs-sm);">
                <span class="badge badge-primary">${tour.category}</span>
                <span class="card-meta-item">⏱️ ${tour.duration}</span>
                <span class="card-meta-item">📊 ${tour.difficulty}</span>
                <span class="card-meta-item">${UI.renderStars(tour.rating)} ${tour.rating} (${tour.reviews})</span>
              </div>
              <p class="room-description">${tour.description}</p>
              <h2 style="font-size: var(--fs-xl); margin: var(--space-xl) 0 var(--space-lg);">¿Qué Incluye?</h2>
              <div class="amenities-list">
                ${tour.includes.map(item => `<div class="amenity-item"><span style="color: var(--success);">✓</span> ${item}</div>`).join('')}
              </div>
            </div>
          </div>
          <div class="booking-form-card">
            <h3>🎫 Reservar Tour</h3>
            <div class="card-price" style="text-align: center; margin-bottom: var(--space-xl);">
              <span class="amount" style="font-size: var(--fs-3xl);">$${tour.price}</span><span class="period">/ persona</span>
            </div>
            <form onsubmit="handleTourBooking(event, ${tour.id})">
              <div class="form-group"><label class="form-label">Fecha</label><input type="date" class="form-input" id="tour-date" min="${new Date().toISOString().split('T')[0]}" required /></div>
              <div class="form-group"><label class="form-label">Personas</label>
                <select class="form-input" id="tour-people" onchange="updateTourPrice(${tour.price})">
                  ${Array.from({ length: tour.maxPeople }, (_, i) => `<option value="${i + 1}">${i + 1} ${i === 0 ? 'Persona' : 'Personas'}</option>`).join('')}
                </select>
              </div>
              <div style="background: var(--neutral-50); border-radius: var(--radius-lg); padding: var(--space-md); margin-bottom: var(--space-lg);">
                <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: var(--fs-md);"><span>Total</span><span id="tour-total" style="color: var(--primary);">$${tour.price}</span></div>
              </div>
              <button type="submit" class="btn btn-primary btn-lg btn-full">✓ Reservar Tour</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `);
  document.getElementById('navbar').classList.add('scrolled');
}

function updateTourPrice(basePrice) {
  const people = parseInt(document.getElementById('tour-people').value);
  document.getElementById('tour-total').textContent = `$${basePrice * people}`;
}


// ════════════════════════════════════════
// LOGIN
// ════════════════════════════════════════
function renderLogin() {
  UI.render(`
    <div class="auth-page">
      <div class="auth-visual">
        <img src="images/hotel-hero.png" alt="Colombia Turística" />
        <div class="auth-visual-overlay">
          <h2>Bienvenido de vuelta</h2>
          <p>Accede a tu cuenta para gestionar tus reservas y descubrir Colombia</p>
        </div>
      </div>
      <div class="auth-form-section">
        <div class="auth-form-wrapper">
          <div class="logo-section">
            <div style="width:42px;height:42px;background:var(--gradient-primary);border-radius:var(--radius-lg);display:flex;align-items:center;justify-content:center;font-size:1.4rem;color:white;">🇨🇴</div>
            <span style="font-family:var(--font-display);font-size:var(--fs-lg);font-weight:700;">Colombia Turística</span>
          </div>
          <h2>Iniciar Sesión</h2>
          <p class="subtitle">Ingresa tus credenciales para continuar</p>
          <form onsubmit="handleLogin(event)">
            <div class="form-group"><label class="form-label">Correo Electrónico</label><input type="email" class="form-input" placeholder="tu@correo.com" id="login-email" required /></div>
            <div class="form-group"><label class="form-label">Contraseña</label><input type="password" class="form-input" placeholder="••••••••" id="login-password" required /></div>
            <button type="submit" class="btn btn-primary btn-lg btn-full">Iniciar Sesión</button>
          </form>
          <div class="auth-divider">o</div>
          <p class="auth-switch">¿No tienes cuenta? <a onclick="Router.navigate('#/register')">Regístrate gratis</a></p>
          <p style="text-align: center; margin-top: var(--space-lg); font-size: var(--fs-xs); color: var(--neutral-400);">Admin: admin@hotel.com / admin123</p>
        </div>
      </div>
    </div>
  `);
  document.getElementById('navbar').classList.add('scrolled');
}

function renderRegister() {
  UI.render(`
    <div class="auth-page">
      <div class="auth-visual">
        <img src="images/room-suite.png" alt="Suite" />
        <div class="auth-visual-overlay">
          <h2>Comienza tu aventura</h2>
          <p>Crea tu cuenta para explorar Colombia y gestionar tus reservas</p>
        </div>
      </div>
      <div class="auth-form-section">
        <div class="auth-form-wrapper">
          <div class="logo-section">
            <div style="width:42px;height:42px;background:var(--gradient-primary);border-radius:var(--radius-lg);display:flex;align-items:center;justify-content:center;font-size:1.4rem;color:white;">🇨🇴</div>
            <span style="font-family:var(--font-display);font-size:var(--fs-lg);font-weight:700;">Colombia Turística</span>
          </div>
          <h2>Crear Cuenta</h2>
          <p class="subtitle">Únete a la experiencia Colombia Turística</p>
          <form onsubmit="handleRegister(event)">
            <div class="form-group"><label class="form-label">Nombre Completo</label><input type="text" class="form-input" placeholder="Juan Pérez" id="register-name" required /></div>
            <div class="form-group"><label class="form-label">Correo Electrónico</label><input type="email" class="form-input" placeholder="tu@correo.com" id="register-email" required /></div>
            <div class="form-group"><label class="form-label">Contraseña</label><input type="password" class="form-input" placeholder="Mínimo 6 caracteres" id="register-password" minlength="6" required /></div>
            <button type="submit" class="btn btn-primary btn-lg btn-full">Crear Cuenta</button>
          </form>
          <div class="auth-divider">o</div>
          <p class="auth-switch">¿Ya tienes cuenta? <a onclick="Router.navigate('#/login')">Inicia sesión</a></p>
        </div>
      </div>
    </div>
  `);
  document.getElementById('navbar').classList.add('scrolled');
}


// ════════════════════════════════════════
// DASHBOARD
// ════════════════════════════════════════
function renderDashboard() {
  const user = DataStore.getCurrentUser();
  if (!user) { Router.navigate('#/login'); return; }
  if (user.role === 'admin') { renderAdminDashboard(user); } else { renderClientDashboard(user); }
}

function renderClientDashboard(user) {
  const reservations = DataStore.getUserReservations(user.id);
  UI.render(`
    <section class="dashboard">
      <div class="container">
        <div class="dashboard-grid">
          <aside class="dashboard-sidebar">
            <div class="sidebar-user">
              <div class="sidebar-avatar">${user.name.charAt(0)}</div>
              <h3 style="font-family: var(--font-ui); font-size: var(--fs-md);">${user.name}</h3>
              <p style="font-size: var(--fs-sm); color: var(--neutral-400);">${user.email}</p>
            </div>
            <nav class="sidebar-nav">
              <a href="#" class="active" onclick="event.preventDefault()">📊 Mis Reservas</a>
              <a href="#/destinos">🗺️ Destinos</a>
              <a href="#/rooms">🏨 Habitaciones</a>
              <a href="#/tours">🎭 Tours</a>
              <a href="#" onclick="event.preventDefault(); DataStore.logout(); UI.showToast('Sesión cerrada'); Router.navigate('#/');">🚪 Cerrar Sesión</a>
            </nav>
          </aside>
          <div class="dashboard-content">
            <h2 style="margin-bottom: var(--space-xl);">¡Hola, ${user.name.split(' ')[0]}! 👋</h2>
            <div class="stats-grid">
              <div class="stat-card"><div class="stat-icon blue">🏨</div><div><div class="stat-value">${reservations.filter(r => r.type === 'room').length}</div><div class="stat-label">Reservas Hotel</div></div></div>
              <div class="stat-card"><div class="stat-icon green">🗺️</div><div><div class="stat-value">${reservations.filter(r => r.type === 'tour').length}</div><div class="stat-label">Tours</div></div></div>
              <div class="stat-card"><div class="stat-icon gold">⭐</div><div><div class="stat-value">${reservations.length}</div><div class="stat-label">Total</div></div></div>
            </div>
            <div class="table-wrapper">
              <div class="table-header"><h3>Mis Reservas</h3></div>
              ${reservations.length > 0 ? `<table><thead><tr><th>ID</th><th>Tipo</th><th>Detalle</th><th>Ciudad</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>
                ${reservations.map(r => {
    const city = DataStore.getCity(r.cityId);
    return `<tr><td>#${r.id}</td><td><span class="badge ${r.type === 'room' ? 'badge-primary' : 'badge-success'}">${r.type === 'room' ? '🏨' : '🗺️'}</span></td><td>${r.itemName}</td><td>${city ? city.emoji + ' ' + city.name : '-'}</td><td><span class="badge ${r.status === 'confirmed' ? 'badge-success' : 'badge-danger'}">${r.status === 'confirmed' ? 'Confirmada' : 'Cancelada'}</span></td><td>${r.status === 'confirmed' ? `<button class="btn btn-sm" style="color:var(--danger);border:1px solid var(--danger);" onclick="cancelReservation(${r.id})">Cancelar</button>` : '-'}</td></tr>`;
  }).join('')}
              </tbody></table>` : `<div style="text-align:center;padding:var(--space-4xl);color:var(--neutral-400);"><p style="font-size:3rem;margin-bottom:var(--space-md);">📋</p><p style="font-size:var(--fs-lg);margin-bottom:var(--space-xl);">No tienes reservas aún</p><a href="#/destinos" class="btn btn-primary">Explorar Destinos</a></div>`}
            </div>
          </div>
        </div>
      </div>
    </section>
  `);
  document.getElementById('navbar').classList.add('scrolled');
}

function renderAdminDashboard(user) {
  const rooms = DataStore.getRooms(); const tours = DataStore.getTours(); const reservations = DataStore.getReservations(); const users = DataStore.getUsers();
  UI.render(`
    <section class="dashboard">
      <div class="container">
        <div class="dashboard-grid">
          <aside class="dashboard-sidebar">
            <div class="sidebar-user">
              <div class="sidebar-avatar" style="background: var(--gradient-accent);">A</div>
              <h3 style="font-family: var(--font-ui); font-size: var(--fs-md);">Admin</h3>
              <span class="badge badge-warning" style="margin-top: var(--space-sm);">Administrador</span>
            </div>
            <nav class="sidebar-nav">
              <a href="#" class="active" onclick="event.preventDefault(); showAdminTab('overview')">📊 Resumen</a>
              <a href="#" onclick="event.preventDefault(); showAdminTab('rooms')">🏨 Habitaciones</a>
              <a href="#" onclick="event.preventDefault(); showAdminTab('tours')">🗺️ Tours</a>
              <a href="#" onclick="event.preventDefault(); showAdminTab('reservations')">📋 Reservas</a>
              <a href="#" onclick="event.preventDefault(); showAdminTab('users')">👥 Usuarios</a>
              <a href="#" onclick="event.preventDefault(); DataStore.logout(); UI.showToast('Sesión cerrada'); Router.navigate('#/');">🚪 Salir</a>
            </nav>
          </aside>
          <div class="dashboard-content" id="admin-content">
            <div id="tab-overview">
              <h2 style="margin-bottom: var(--space-xl);">Panel de Administración</h2>
              <div class="stats-grid">
                <div class="stat-card"><div class="stat-icon blue">🏨</div><div><div class="stat-value">${rooms.length}</div><div class="stat-label">Habitaciones</div></div></div>
                <div class="stat-card"><div class="stat-icon green">🗺️</div><div><div class="stat-value">${tours.length}</div><div class="stat-label">Tours</div></div></div>
                <div class="stat-card"><div class="stat-icon gold">📋</div><div><div class="stat-value">${reservations.length}</div><div class="stat-label">Reservas</div></div></div>
                <div class="stat-card"><div class="stat-icon blue">👥</div><div><div class="stat-value">${users.length}</div><div class="stat-label">Usuarios</div></div></div>
              </div>
            </div>
            <div id="tab-rooms" style="display:none;"><h2 style="margin-bottom:var(--space-xl);">Gestión de Habitaciones</h2>
              <div class="table-wrapper"><table><thead><tr><th>Ciudad</th><th>Tipo</th><th>Precio</th><th>Acciones</th></tr></thead><tbody>
                ${rooms.map(r => { const c = DataStore.getCity(r.city); return `<tr><td>${c ? c.emoji + ' ' + c.name : '-'}</td><td>${r.type}</td><td>$${r.price}</td><td><button class="btn btn-sm btn-secondary" onclick="editRoomPrompt(${r.id})">✏️</button> <button class="btn btn-sm" style="color:var(--danger);border:1px solid var(--danger);" onclick="deleteRoom(${r.id})">🗑️</button></td></tr>`; }).join('')}
              </tbody></table></div>
            </div>
            <div id="tab-tours" style="display:none;"><h2 style="margin-bottom:var(--space-xl);">Gestión de Tours</h2>
              <div class="table-wrapper"><table><thead><tr><th>Ciudad</th><th>Tour</th><th>Precio</th><th>Acciones</th></tr></thead><tbody>
                ${tours.map(t => { const c = DataStore.getCity(t.city); return `<tr><td>${c ? c.emoji + ' ' + c.name : '-'}</td><td>${t.name}</td><td>$${t.price}</td><td><button class="btn btn-sm btn-secondary" onclick="editTourPrompt(${t.id})">✏️</button> <button class="btn btn-sm" style="color:var(--danger);border:1px solid var(--danger);" onclick="deleteTour(${t.id})">🗑️</button></td></tr>`; }).join('')}
              </tbody></table></div>
            </div>
            <div id="tab-reservations" style="display:none;"><h2 style="margin-bottom:var(--space-xl);">Reservas</h2>
              <div class="table-wrapper">${reservations.length ? `<table><thead><tr><th>ID</th><th>Usuario</th><th>Tipo</th><th>Detalle</th><th>Estado</th></tr></thead><tbody>${reservations.map(r => `<tr><td>#${r.id}</td><td>${DataStore.getUser(r.userId)?.name || 'N/A'}</td><td>${r.type}</td><td>${r.itemName}</td><td><span class="badge ${r.status === 'confirmed' ? 'badge-success' : 'badge-danger'}">${r.status === 'confirmed' ? 'OK' : 'X'}</span></td></tr>`).join('')}</tbody></table>` : '<div style="padding:var(--space-2xl);text-align:center;color:var(--neutral-400);">Sin reservas</div>'}</div>
            </div>
            <div id="tab-users" style="display:none;"><h2 style="margin-bottom:var(--space-xl);">Usuarios</h2>
              <div class="table-wrapper"><table><thead><tr><th>ID</th><th>Nombre</th><th>Email</th><th>Rol</th></tr></thead><tbody>${users.map(u => `<tr><td>#${u.id}</td><td>${u.name}</td><td>${u.email}</td><td><span class="badge ${u.role === 'admin' ? 'badge-warning' : 'badge-primary'}">${u.role}</span></td></tr>`).join('')}</tbody></table></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `);
  document.getElementById('navbar').classList.add('scrolled');
}

function showAdminTab(tab) {
  document.querySelectorAll('[id^="tab-"]').forEach(el => el.style.display = 'none');
  document.getElementById(`tab-${tab}`).style.display = '';
  document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));
  event.target.classList.add('active');
}


// ════════════════════════════════════════
// EVENT HANDLERS
// ════════════════════════════════════════
function handleLogin(e) { e.preventDefault(); const result = DataStore.loginUser(document.getElementById('login-email').value, document.getElementById('login-password').value); if (result.error) { UI.showToast(result.error, 'error'); } else { UI.showToast(`¡Bienvenido, ${result.name}!`); UI.updateNavbar(); Router.navigate('#/dashboard'); } }
function handleRegister(e) { e.preventDefault(); const n = document.getElementById('register-name').value, em = document.getElementById('register-email').value, p = document.getElementById('register-password').value; const result = DataStore.registerUser(n, em, p); if (result.error) { UI.showToast(result.error, 'error'); } else { DataStore.loginUser(em, p); UI.showToast('¡Cuenta creada!'); UI.updateNavbar(); Router.navigate('#/dashboard'); } }

function handleRoomBooking(e, roomId) {
  e.preventDefault();
  if (!DataStore.isLoggedIn()) { UI.showToast('Debes iniciar sesión', 'warning'); Router.navigate('#/login'); return; }
  const room = DataStore.getRoom(roomId); const user = DataStore.getCurrentUser();
  DataStore.addReservation({ userId: user.id, type: 'room', itemId: roomId, itemName: room.type, cityId: room.city, checkin: document.getElementById('booking-checkin').value, checkout: document.getElementById('booking-checkout').value, guests: document.getElementById('booking-guests').value });
  UI.showToast('🎉 ¡Reserva confirmada!'); setTimeout(() => Router.navigate('#/dashboard'), 1500);
}

function handleTourBooking(e, tourId) {
  e.preventDefault();
  if (!DataStore.isLoggedIn()) { UI.showToast('Debes iniciar sesión', 'warning'); Router.navigate('#/login'); return; }
  const tour = DataStore.getTour(tourId); const user = DataStore.getCurrentUser();
  DataStore.addReservation({ userId: user.id, type: 'tour', itemId: tourId, itemName: tour.name, cityId: tour.city, date: document.getElementById('tour-date').value, people: document.getElementById('tour-people').value });
  UI.showToast('🎉 ¡Tour reservado!'); setTimeout(() => Router.navigate('#/dashboard'), 1500);
}

function cancelReservation(id) { if (confirm('¿Cancelar esta reserva?')) { DataStore.cancelReservation(id); UI.showToast('Reserva cancelada', 'info'); renderDashboard(); } }
function deleteRoom(id) { if (confirm('¿Eliminar?')) { DataStore.deleteRoom(id); UI.showToast('Eliminado', 'info'); renderDashboard(); } }
function deleteTour(id) { if (confirm('¿Eliminar?')) { DataStore.deleteTour(id); UI.showToast('Eliminado', 'info'); renderDashboard(); } }
function editRoomPrompt(id) { const r = DataStore.getRoom(id); const p = prompt(`Nuevo precio para "${r.type}" ($${r.price}):`, r.price); if (p) { DataStore.updateRoom(id, { price: parseInt(p) }); UI.showToast('Actualizado'); renderDashboard(); } }
function editTourPrompt(id) { const t = DataStore.getTour(id); const p = prompt(`Nuevo precio para "${t.name}" ($${t.price}):`, t.price); if (p) { DataStore.updateTour(id, { price: parseInt(p) }); UI.showToast('Actualizado'); renderDashboard(); } }
function showAddRoomModal() { const type = prompt('Nombre:'); if (!type) return; const price = prompt('Precio:'); DataStore.addRoom({ type, price: parseInt(price), city: 'barranquilla', description: 'Nueva habitación', image: 'data:image/svg+xml,...', capacity: 2, size: 30, amenities: ['📶 WiFi', '❄️ A/C'], rating: 4.0, reviews: 0, available: true, badge: 'Nuevo' }); UI.showToast('Agregado'); renderDashboard(); }
function showAddTourModal() { const name = prompt('Nombre:'); if (!name) return; const price = prompt('Precio:'); DataStore.addTour({ name, price: parseInt(price), city: 'barranquilla', description: 'Nuevo tour', image: 'data:image/svg+xml,...', duration: '4h', difficulty: 'Fácil', category: 'Cultural', maxPeople: 10, rating: 4.0, reviews: 0, includes: ['Guía'] }); UI.showToast('Agregado'); renderDashboard(); }

// ════════════════════════════════════════
// IMAGE EDITING FUNCTIONS
// ════════════════════════════════════════

// ── Shared edit button style (injected via CSS class) ──
(function() {
  const style = document.createElement('style');
  style.textContent = `
    .img-edit-btn {
      position: absolute;
      top: 8px;
      right: 8px;
      background: rgba(0,0,0,0.55);
      color: white;
      border: none;
      border-radius: 50%;
      width: 32px;
      height: 32px;
      cursor: pointer;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s, transform 0.2s;
      z-index: 3;
      opacity: 0;
      pointer-events: auto;
    }
    .img-edit-btn:hover {
      background: rgba(0,0,0,0.85);
      transform: scale(1.15);
    }
    .card:hover .img-edit-btn,
    .city-card:hover .img-edit-btn,
    .city-card-bg:hover .img-edit-btn,
    .city-detail-visual:hover .img-edit-btn,
    .city-hero:hover .img-edit-btn,
    .card-img:hover .img-edit-btn,
    div:hover > .img-edit-btn {
      opacity: 1;
    }
  `;
  document.head.appendChild(style);
})();

// ── City Image Overrides ──
function getCityImageOverrides() {
  try { return JSON.parse(localStorage.getItem('city_image_overrides')) || {}; }
  catch { return {}; }
}

function getCityImage(cityId, defaultImage) {
  const overrides = getCityImageOverrides();
  return overrides[cityId] || defaultImage;
}

function editCityImage(cityId, btn) {
  event.preventDefault();
  event.stopPropagation();
  const overrides = getCityImageOverrides();
  const currentUrl = overrides[cityId] || '';
  const city = DataStore.getCity(cityId);
  const newUrl = prompt(`📷 Pega la URL de la nueva imagen para ${city ? city.name : 'esta ciudad'}:`, currentUrl);
  if (newUrl !== null && newUrl.trim() !== '') {
    overrides[cityId] = newUrl.trim();
    localStorage.setItem('city_image_overrides', JSON.stringify(overrides));
    // Update image immediately
    const container = btn.closest('div');
    if (container) {
      const img = container.querySelector('img');
      if (img) { img.style.display = ''; img.src = newUrl.trim(); }
    }
    UI.showToast('✅ Imagen de ciudad actualizada');
  } else if (newUrl !== null && newUrl.trim() === '') {
    delete overrides[cityId];
    localStorage.setItem('city_image_overrides', JSON.stringify(overrides));
    location.reload();
    UI.showToast('🔄 Imagen restaurada');
  }
}

// ── Landmark Image Overrides ──
function getLandmarkImageOverrides() {
  try { return JSON.parse(localStorage.getItem('landmark_image_overrides')) || {}; }
  catch { return {}; }
}

function getLandmarkImage(cityId, index, defaultImage) {
  const overrides = getLandmarkImageOverrides();
  const key = `${cityId}_${index}`;
  return overrides[key] || defaultImage;
}

function editLandmarkImage(cityId, index, btn) {
  event.preventDefault();
  event.stopPropagation();
  const overrides = getLandmarkImageOverrides();
  const key = `${cityId}_${index}`;
  const currentUrl = overrides[key] || '';
  const newUrl = prompt('📷 Pega la URL de la nueva imagen para este lugar:', currentUrl);
  if (newUrl !== null && newUrl.trim() !== '') {
    overrides[key] = newUrl.trim();
    localStorage.setItem('landmark_image_overrides', JSON.stringify(overrides));
    const container = btn.closest('div[style*="height:180px"]');
    if (container) {
      const img = container.querySelector('img');
      if (img) { img.style.display = ''; img.src = newUrl.trim(); }
    }
    UI.showToast('✅ Imagen de lugar actualizada');
  } else if (newUrl !== null && newUrl.trim() === '') {
    delete overrides[key];
    localStorage.setItem('landmark_image_overrides', JSON.stringify(overrides));
    const params = Router.currentParams || {};
    if (params.id) renderCityDetail(params);
    UI.showToast('🔄 Imagen restaurada');
  }
}

// ── Room Image Edit ──
function editRoomImage(roomId, btn) {
  event.preventDefault();
  event.stopPropagation();
  const room = DataStore.getRoom(roomId);
  if (!room) return;
  const newUrl = prompt(`📷 Pega la URL de la nueva imagen para "${room.type}":`, room.image);
  if (newUrl !== null && newUrl.trim() !== '') {
    DataStore.updateRoom(roomId, { image: newUrl.trim() });
    const container = btn.closest('.card-img');
    if (container) {
      const img = container.querySelector('img');
      if (img) { img.style.display = ''; img.src = newUrl.trim(); }
    }
    UI.showToast('✅ Imagen de habitación actualizada');
  }
}

// ── Tour Image Edit ──
function editTourImage(tourId, btn) {
  event.preventDefault();
  event.stopPropagation();
  const tour = DataStore.getTour(tourId);
  if (!tour) return;
  const newUrl = prompt(`📷 Pega la URL de la nueva imagen para "${tour.name}":`, tour.image);
  if (newUrl !== null && newUrl.trim() !== '') {
    DataStore.updateTour(tourId, { image: newUrl.trim() });
    const container = btn.closest('.card-img');
    if (container) {
      const img = container.querySelector('img');
      if (img) { img.style.display = ''; img.src = newUrl.trim(); }
    }
    UI.showToast('✅ Imagen de tour actualizada');
  }
}
