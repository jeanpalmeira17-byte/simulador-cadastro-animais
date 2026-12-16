const cadastro = document.getElementById("cadastro");
const mensagem = document.getElementById("mensagem");
const busca = document.getElementById("busca");
const lista = document.getElementById("lista");

const chave = "cadastro-animal-v1";
let animais = [];
try { animais = JSON.parse(localStorage.getItem(chave) || "[]"); } catch {}
const normalizar = texto => texto.trim().toLocaleLowerCase("pt-BR");
// Só atualiza a lista depois de conseguir salvar a alteração.
function salvar(novos) {
    try { localStorage.setItem(chave, JSON.stringify(novos)); }
    catch { mensagem.textContent = "O navegador bloqueou o armazenamento."; return false; }
    animais = novos;
    mostrar();
    return true;
}
function mostrar() {
    lista.replaceChildren();
    const termo = normalizar(busca.value);
    for (const animal of animais.filter(item =>
        [item.brinco,item.nome,item.especie].some(valor => normalizar(valor).includes(termo)))) {
        const linha = lista.insertRow();
        for (const valor of [animal.brinco,animal.nome,animal.especie,animal.peso + " kg"])
            linha.insertCell().textContent = valor;
        const remover = document.createElement("button");
        remover.textContent = "Remover";
        remover.setAttribute("aria-label", "Remover animal " + animal.brinco);
        remover.onclick = () => {
            if (salvar(animais.filter(item => item !== animal))) mensagem.textContent = "Animal removido.";
        };
        linha.insertCell().append(remover);
    }
    if (!lista.rows.length) {
        const celula = lista.insertRow().insertCell();
        celula.colSpan = 5;
        celula.textContent = "Nenhum animal encontrado.";
    }
}
cadastro.addEventListener("submit", evento => {
    evento.preventDefault();
    const animal = Object.fromEntries([...new FormData(cadastro)].map(([campo,valor]) => [campo,valor.trim()]));
    if (!animal.brinco || !animal.nome) { mensagem.textContent = "Preencha brinco e nome."; return; }
    if (animais.some(item => normalizar(item.brinco) === normalizar(animal.brinco))) {
        mensagem.textContent = "Já existe um animal com esse brinco."; return;
    }
    if (salvar([...animais,animal])) { mensagem.textContent = "Animal cadastrado."; cadastro.reset(); }
});
busca.addEventListener("input", mostrar);
mostrar();

// Desenvolvido pelo professor Jean Palmeira.
