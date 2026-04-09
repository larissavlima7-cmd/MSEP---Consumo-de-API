//Faça testes com alguma dessas marcas: 
// alva
// anna sui
// annabelle
// benefit
// boosh
// burt's bees
// butter london
// c'est moi
// cargo cosmetics
// china glaze
// clinique
// coastal classic creation
// colourpop
// covergirl
// dalish
// deciem
// dior
// dr. hauschka
// e.l.f.
// essie
// fenty
// glossier
// green people
// iman
// l'oreal
// lotus cosmetics usa
// maia's mineral galaxy
// marcelle
// marienatie
// maybelline
// milani
// mineral fusion
// misa
// mistura
// moov
// nudus
// nyx
// orly
// pacifica
// penny lane organics
// physicians formula
// piggy paint
// pure anada
// rejuva minerals
// revlon
// sally b's skin yummies
// salon perfect
// sante
// sinful colours
// smashbox
// stila
// suncoat
// w3llpeople
// wet n wild
// zorah
// zorah biocosmetiques

//Importa o prompt-sync para receber input do usuário
const prompt = require("prompt-sync")();

async function consultaProduto(){
    try{
   //recebe a marcado produto do usuário
    let produto = prompt("Digite a marca do produto: ");
    //retira os espaços e padroniza as letras
    produto = encodeURIComponent(produto);

    //validação
    if (!produto) {
            console.log("Por favor, digite uma marca válida.");
            return;
        }

    //link API makeup
    const url = `http://makeup-api.herokuapp.com/api/v1/products.json?brand=${produto}`;

    //busca dos dados
    const resposta = await fetch(url);
    const dados = await resposta.json();
    
    //validação
    if(dados.length === 0) {
        console.log("Produto não encontrado");
        return;
    }

    //Exibe os dados
    const primeiroProd = dados [0];
    console.log("Dados do Produto: ");
    console.log("ID: ", primeiroProd.id);
    console.log("Nome: ", primeiroProd.name);
    console.log("Preço: ", primeiroProd.price);
    console.log("Descrição: ", primeiroProd.description?primeiroProd.description.substring(0,200) : "Sem descrição disponível");
    } catch (erro) {
            console.log("erro ao acessar a API");
            console.log(erro.message);
    };
}
consultaProduto();
