const links = [

{
    titulo: "ALTERAÇÃO DE RANCHO",
    resumo: "Sistema para realizar as alterações na previsão de rancho",
    imagem: "imagens/rancho.jpg",
    link: "https://pimenta2007.github.io/alteracaoderancho/"
},

{
    titulo: "EAD",
    resumo: "Site dos cursos da PM. Fazer PVT e INGLÊS",
    imagem: "imagens/ead.png",
    link: "https://ead.pmesp.org/login/index.php"
},

{
    titulo: "RESULTADO ONLINE",
    resumo: "Site para lançar os resultados online",
    imagem: "imagens/sia.webp",
    link: "https://apmbb.com.br/siaap/"
},

{
    titulo: "FO 1ºA",
    resumo: "Planilha do FO do nosso pelotão (1ºA)",
    imagem: "imagens/villas.jpeg",
    link: "https://docs.google.com/spreadsheets/d/1XK1k0ogi6alcs-hzP8594CkLiZmg4zRPNIeHiuOJuQs/edit?gid=1293600117#gid=1293600117"
},

{
    titulo: "EMAIL (iNotes)",
    resumo: "Email institucional",
    imagem: "imagens/email.png",
    link: "https://correio.policiamilitar.sp.gov.br/iwaredir.nsf"
},

{
    titulo: "SGE ANOTAÇÕES E MÉRITOS",
    resumo: "Site para checarmos as anotações e méritos",
    imagem: "imagens/email.jpeg",
    link: "https://correio.policiamilitar.sp.gov.br/iwaredir.nsf"
},

{
    titulo: "INTRANET",
    resumo: "Internet da corporação. Lembre de estar conectado à WCorp",
    imagem: "imagens/intranet.jpg",
    link: "https://intranet.policiamilitar.sp.gov.br/"
},

{
    titulo: "CIAF",
    resumo: "Site para vermos principalmente a folha de pagamento",
    imagem: "imagens/intranet.jpg",
    link: "https://www.ciaf.policiamilitar.sp.gov.br/folhadepagamento/autenticacaosegura.aspx"
},

{
    titulo: "MOODLE",
    resumo: "Site para lançarmo as atividades realizadas nas aulas de direito",
    imagem: "imagens/moodle.png",
    link: "https://moodle-apmbb.web.app/dashboard"
},

{
    titulo: "PÁTIO VIRTUAL",
    resumo: "Escalas, cadetes escalados no dia de hoje",
    imagem: "imagens/moodle.png",
    link: "https://resultadoapmbb.web.app/"
},

{
    titulo: "CANTINA DAXV",
    resumo: "Lançar a compra de alimentos",
    imagem: "imagens/daxvC.png",
    link: "https://daxv.org/"
},

{
    titulo: "LOJA DAXV CLIENTE",
    resumo: "Aqui vemos quais são as pendências de pagamentos dos pedidos realizados na loja do DAXV",
    imagem: "imagens/daxvC.png",
    link: "https://www.lojadaxv.apmbb.com.br/cliente.php"
},

{
    titulo: "DRIVE ESCALAS",
    resumo: "Drive com todas as escalas relevantes da turma",
    imagem: "imagens/daxvC.png",
    link: "https://drive.google.com/drive/folders/1ac2CGhXzydfwU6rhJH43slKKIH7sap4q"
},


];

const container = document.getElementById("cards");

links.forEach(item => {

    const card = document.createElement("a");

    card.className = "card";

    card.href = item.link;

    card.target = "_blank";

    card.innerHTML = `
        <img src="${item.imagem}" alt="${item.titulo}">
        <div class="conteudo">
            <h2>${item.titulo}</h2>
            <p>${item.resumo}</p>
        </div>
    `;

    container.appendChild(card);

});