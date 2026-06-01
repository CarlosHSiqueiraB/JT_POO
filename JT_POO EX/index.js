class Produto{
    constructor(nome, preco){
        this.nome = nome;
        this.preco = preco;
    }

    exibirInfo(){
        return `Produto: ${this.nome}, Preço: R$${this.preco.toFixed(2)}`;
    }

}

const Ivone = new Produto("Desodorante Legal", 70)
const Avon = new Produto("Perfume", 99999999999)


console.log(Ivone.exibirInfo())

class Carrinho{
    constructor(){
        this.itens = [];
    }

    adicionarProduto(Produto){
        this.itens.push(Produto);
    }

    calcularTotal(){
        return this.itens.reduce((total, p) => total + p.preco, 0);
    }
}

const celular = new Produto("IFome", 50);
const meuCarrinho = new Carrinho();
meuCarrinho.adicionarProduto(celular);













console.log(meuCarrinho.calcularTotal())