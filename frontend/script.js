
const API_URL = 'http://localhost:4000/programmes';
const listContainer = document.getElementById('list');
const form = document.getElementById('programmeForm');

function renderProgramme(prog) {
  const div = document.createElement('div');
  div.className = 'programme-item';
  div.innerHTML = `
    <h3>${prog.titre}</h3>
    <p>${prog.description}</p>
    <p><strong>Durée :</strong> ${prog.duree}</p>
    <p><strong>Compétences :</strong> ${prog.competences.join(', ')}</p>
    <button class="delete-btn">Supprimer</button>
  `;

  div.querySelector('.delete-btn').addEventListener('click', () => {
    if (confirm(`Supprimer "${prog.titre}" ?`)) deleteProgramme(prog.id);
  });

  return div;
}

const loadProgrammes = async () => {
  listContainer.innerHTML = '<p>Chargement...</p>';
  try {
    const { data } = await axios.get(API_URL);
    listContainer.innerHTML = '';
    data.forEach(p => listContainer.appendChild(renderProgramme(p)));
  } catch {
    listContainer.innerHTML = '<p>Erreur de chargement.</p>';
  }
};

const deleteProgramme = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    loadProgrammes();
  } catch {
    alert('Erreur lors de la suppression.');
  }
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const newProg = {
    titre: form.titre.value.trim(),
    description: form.description.value.trim(),
    duree: form.duree.value.trim(),
    competences: form.competences.value.split(',').map(c => c.trim())
  };
  try {
    await axios.post(API_URL, newProg);
    form.reset();
    loadProgrammes();
  } catch {
    alert('Erreur lors de l\'ajout.');
  }
});

document.addEventListener('DOMContentLoaded', loadProgrammes);
