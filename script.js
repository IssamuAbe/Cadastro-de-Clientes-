console.log("JS carregado");

const API_URL = "https://crudcrud.com/api/6d8aae467cc648848a717379df1a3bc6/clientes";

const form = document.getElementById("formCliente");
const lista = document.getElementById("listaClientes");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ nome, email })
    });

  } catch (error) {
    console.error("Erro ao cadastrar cliente:", error);
  } finally {
    form.reset();
  }
  listarClientes();
});

async function listarClientes() {
  try {
    lista.innerHTML = "";

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Erro ao acessar a API");
    }

    const clientes = await response.json();

    clientes.forEach(cliente => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${cliente.nome} - ${cliente.email}
      `;
      lista.appendChild(li);
    });

  } catch (error) {
    console.error(error);
    lista.innerHTML = "<li>Erro ao carregar clientes.</li>";
  }
}
listarClientes();

async function excluirCliente(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    listarClientes();
    
}