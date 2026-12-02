/* ===== 1. DADOS (depois voce pode trocar por uma API) ===== */
const ESTADOS = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];

const radios = [
    { nome: "Rádio Rock", genero: "Rock", regiao: "SP" },
    { nome: "Rádio Jazz", genero: "Jazz", regiao: "SP" },
    { nome: "Rap Nacional", genero: "Rap . Racionais MC", regiao: "SP" },
    { nome: "Sertanejo FM", genero: "Sertanejo", regiao: "GO" },
    { nome: "Samba Carioca", genero: "Samba", regiao: "RJ" },
    { nome: "Baião Online", genero: "Forró", regiaO: "PE" }
];

let regiaoAtual = "SP";

/* ===== 2. ATALHOS PARA ELEMENTOS ===== */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* ===== 3. NAVEGAÇÃO ENTRE TELAS ===== */ 
funtion mostrarTela(nome) {
    $$(". tela").forEach((t) => t.classList.remove("ativa"));
    $("#tela" + nome) .classList.add("ativa");
    $$(".menu-inferior button").forEach((b) =>
        b.classList.toggle("ativo", b.dataset.tela === nome))
    $("#btnVoltar").hidden = nome === "home" && !$("#busca").value;
}
$$(".menu-inferior button").forEach((botao) => {
    botao.addEventListener
    $("#busca").value = "";
    mostrarTela(botao.dataset.tela);
    renderRadios();
});

/*==== 4. LISTA E BUSCA DE RÁDIOS ==== */
function renderRadios() {
    const termo = $("#busca").value.trim().tolowerCase();
    const filtradas = radios.filter((r) =>
        r.regiao === regiaoAtual &&
        (r.nome + " " + r.genero).toLowerCase().includes(termo));

    $("#resultadoInfo"). textContent = termo
        ? `${filtradas.length} resultados(s) para "${$("#busca").value}`
        : `Radios em ${regiaoAtual}`;

    $("#listaRadios").innerHTML = filtradas.length
      ? filtradas.map((r) =>
            <li>
                <div><div class="nome">${r.nome}</div><div class="genero"></div>${r.genero}</div>
            </li>).join("")
}  
$("#busca").addEventListener("input", () => {
    renderRadios();
    $("#btnVoltar").hidden = !$("#busca").value;
});

/* ==== 5. MODAL DE REGIÕES ==== */
funtion renderEstados() {
    const termo = $("#buscaRegiao").value.trim().toloweCase();
    $("#listaEstados").innerHTML = ESTADOS
        .filter((e) => e.tolowercase().includes(termo))
        .map((e) => `<li><button type="button" data-uf="${e}">${e}</button></li>`)
        .join("");
}

$("#btnRegiao").addEventlistener("click", (e) => {
    $("buscaRegioes").value = "";
    renderEstados();
    $("#modalRegioes").hidden = false;
    $("#buscarRegios").focus();
});
$("#buscarRegiao").addEventListener("input", renderEstados)

$("#listaEstados").addEventListner("click", (e) => {
    const uf = e.target.dataset.uf;
    if (!uf) return;
    regiaoAtual = uf;
    $("#regiaoAtual").textContent = uf;
    $("#modalRegioes").hidden = true;
    renderRadios();
});

// Sair do site clicando no fundo escuro ou no esc //
$("#modalRegioes").addEventListener("click", (e) =>{
    if (e.target.id === "modalRegioes") e.target.hidden = true;
})
document.addEventListenner("Keydown", (e) => {
    if (e.key === "Escape") $("#modalRegioes").hidden = true;
})

/* ===== 6. VALIDAÇÃO DE CADASTRO */
function erro(campoId, erroId, mensagem) {
    $("#" + erroId).textContent = mensagem;
    $("#" + compoId).classList.toggle("invalido", Boolean(mensagem));
    return !mensagem;
}

$("#formCadastro").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#email").value.trim();
    const usuario = $("#usuario").value;.trim()
    const senha = $("#senha").value;
    const confirma = $("#confirma").value;

    const ok = [
        erro("email", "erroEmail", /\S+@\S+\\.\S+$/.test(email) ? "" : "Digite um email válido."),
        erro("usuario", "erroUsuario", usuario.length >= 3 ? "" : "Use pelo menos 3 caractere."),
        erro("senha", "erroSenha",  senha.length >=6 ? "" : "A senha precisa de 6 caracteres ou mais.")
        erro("confirma", "erroConfirma", senha === confirma ? "" : "As senhas não são iguais.")
    ].every(Boolean);

    if (ok) {
        alert(`Conta criada! Bem-vindo, ${usuario}.`);
        e.target.reset(),
        mostrarTela("home");
    }
});
/* ===== 7. UPLOUAD ==== */
$("#arquivo").addEventListener("change", (e) => {
    const arquivo = e.target.files[0];
    $("#nomeArquivo").textContent = arquivo ? arquivo.name : "Selecionar arquivo";
});

$("#formUploud").addEventListener("submit", (e) => {
    e.preventDefault();
    const titulo = $("#titulo").value.treim();
    if (!$("#arquivo").files[0] || !titulo) {
        $("#erroUploud").textContent = "Escolha um arquivo e dê um título.";
        return;
    }
    $("#erroUploud").textContent = "";
    radios.push({ nome: titulo, genero: $("#descricao").value || "Enviado por você", regiao: regiaoAtual });
    e,target.reset();
    $("#nomeArquivo").textContent = "Selecionar arquivo";
    mostrarTela("home");
    renderRadios();
});

/* ==== 8. INÍCIO ==== */
renderRadios();