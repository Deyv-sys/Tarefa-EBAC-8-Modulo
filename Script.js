
const BASE_URL = 'https://crudcrud.com/api/150b8ed4e14f462ab040520be95a81e9';

const form = document.querySelector('form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('Email');
const ul = document.querySelector('#contener ul');

// Carrega usuários ao iniciar
window.onload = carregarUsuarios;

form.addEventListener('submit', function(event) {
    event.preventDefault();
    const usuario = {
        nome: nameInput.value,
        email: emailInput.value,
        senha: senhaInput.value
    };
    // POST
    fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario)
    })
    .then(() => {
        carregarUsuarios();
        form.reset();
    });
});

// GET (listar)
function carregarUsuarios() {
    fetch(BASE_URL)
        .then(response => response.json())
        .then(usuarios => {
            ul.innerHTML = '';
            usuarios.forEach(usuario => {
                const li = document.createElement('li');
                li.textContent = `${usuario.nome} - ${usuario.email}`;
                
                // Botão deletar
                const btnDel = document.createElement('button');
                btnDel.textContent = 'Remover';
                btnDel.onclick = () => deletarUsuario(usuario._id);

                li.appendChild(btnDel);
                ul.appendChild(li);
            });
        });
}

// DELETE
function deletarUsuario(id) {
    fetch(`${BASE_URL}/${id}`, {
        method: "DELETE"
    })
    .then(carregarUsuarios);
}

// PUT (atualizar) - Exemplo de uso (não implementado na UI básica)
function atualizarUsuario(id, novoUsuario) {
    fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoUsuario)
    })
    .then(carregarUsuarios);
}