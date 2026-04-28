/* ============================================
   APP.JS - Colombia Experiencia Turística
   ============================================ */

Router.register('/', renderHome);
Router.register('/destinos', renderDestinos);
Router.register('/destinos/:id', renderCityDetail);
Router.register('/rooms', renderRooms);
Router.register('/rooms/:id', renderRoomDetail);
Router.register('/tours', renderTours);
Router.register('/tours/:id', renderTourDetail);
Router.register('/login', renderLogin);
Router.register('/register', renderRegister);
Router.register('/dashboard', renderDashboard);

Router.init();
UI.updateNavbar();

console.log('🇨🇴 Colombia Experiencia Turística - App loaded');
