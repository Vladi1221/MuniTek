// agarra las tarjetas que se cargaron en window.TARJETAS y las dibuja en el grid
const grid = document.getElementById('teamGrid');
const contador = document.getElementById('contadorIntegrantes');
const lista = Array.isArray(window.TARJETAS) ? window.TARJETAS : [];

if (grid) {
  lista.forEach((persona, index) => {
    const card = document.createElement('article');
    card.className = persona.esPM ? 'integrante integrante--pm' : 'integrante';
    card.style.setProperty('--card-index', index);

    const cover = document.createElement('div');
    cover.className = 'card-cover';

    const avatarFrame = document.createElement('div');
    avatarFrame.className = 'avatar-frame';

    const avatar = document.createElement('span');
    avatar.className = 'avatar';
    avatar.textContent = persona.avatar || '👤';
    if (Array.from(persona.avatar || '').length > 4) {
      avatar.classList.add('avatar--compact');
    }

    avatarFrame.appendChild(avatar);
    cover.appendChild(avatarFrame);

    const content = document.createElement('div');
    content.className = 'card-content';

    const nombre = document.createElement('h3');
    nombre.textContent = persona.nombre || 'Sin nombre';

    const rol = document.createElement('span');
    rol.className = 'rol';
    rol.textContent = persona.rol || 'Desarrollo · Por definir';

    const desc = document.createElement('p');
    desc.textContent = persona.descripcion || '';

    content.append(nombre, rol, desc);

    if (persona.github) {
      const github = document.createElement('a');
      github.className = 'github-link';
      github.href = persona.github;
      github.target = '_blank';
      github.rel = 'noreferrer';
      github.setAttribute('aria-label', `Ver perfil de GitHub de ${persona.nombre || 'integrante'}`);
      github.textContent = 'GitHub';
      content.appendChild(github);
    }

    card.append(cover, content);
    grid.appendChild(card);
  });
}

// actualiza el contador de integrantes arriba del grid
if (contador) {
  const total = lista.length;
  contador.textContent = `${total} ${total === 1 ? 'integrante' : 'integrantes'}`;
}

// boton de saludo, pueden cambiar el texto o hacer otra cosa
const saludoBtn = document.getElementById('saludoBtn');
if (saludoBtn) {
  saludoBtn.addEventListener('click', () => {
    alert('¡Bienvenidos a la página de nuestro equipo! 🚀');
  });
}
