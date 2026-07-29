/* 
=========================================================
DOCUMENTAÇÃO DE DEPLOY E ARQUITETURA - AV1

Auditores:
Gustavo Gabriel da Silva Kister

1. Como você usou o Polimorfismo na função iniciarRadar() para exibir informações diferentes sem precisar usar um monte de IFs na hora de escrever no HTML?

R:
Foi utilizado o Polimorfismo criando objetos das classes VooComercial
e VooCarga conforme o tipo recebido da API. Depois disso, basta chamar
o método gerarRelatorio() para todos os objetos. Cada classe executa
automaticamente sua própria versão desse método, sem necessidade de
novos IFs para montar o HTML.

2. O que a IA explicou sobre o perigo de expor API Keys no código Front-end?
O que são Variáveis de Ambiente?

R:
API Keys nunca devem ficar escritas diretamente no código JavaScript,
pois qualquer pessoa pode visualizar o código publicado e copiar a chave.
Variáveis de Ambiente (.env) armazenam essas informações de forma segura
fora do código-fonte. Em plataformas como Vercel, Netlify e Render,
essas variáveis são cadastradas nas configurações do projeto durante
o deploy.
=========================================================
*/


// =====================================
// CLASSE MÃE
// =====================================

class Voo {

    constructor(codigo) {
        this.codigo = codigo;
    }

    gerarRelatorio() {
        return `Voo genérico ${this.codigo}`;
    }

}


// =====================================
// CLASSE FILHA - COMERCIAL
// =====================================

class VooComercial extends Voo {

    constructor(codigo, passageiros) {
        super(codigo);
        this.passageiros = passageiros;
    }

    gerarRelatorio() {
        return `✈️ Comercial [${this.codigo}] - ${this.passageiros} vidas a bordo.`;
    }

}


// =====================================
// CLASSE FILHA - CARGA
// =====================================

class VooCarga extends Voo {

    constructor(codigo, cargaToneladas) {
        super(codigo);
        this.cargaToneladas = cargaToneladas;
    }

    gerarRelatorio() {
        return `📦 Cargueiro [${this.codigo}] - ${this.cargaToneladas}T de carga.`;
    }

}


// =====================================
// DADOS DA API
// =====================================

const dadosDaAPI = [

    {
        id: "G3-100",
        tipo: "comercial",
        qtd: 150
    },

    {
        id: "AZ-999",
        tipo: "carga",
        qtd: 80
    },

    {
        id: "LA-200",
        tipo: "comercial",
        qtd: 200
    }

];


// =====================================
// FUNÇÃO PRINCIPAL
// =====================================

async function iniciarRadar() {

    console.log("Conectando ao satélite global de forma segura...");

    const painel = document.getElementById("telaPainel");

    painel.innerHTML = "";

    // Factory simples utilizando map()
    const voosProcessados = dadosDaAPI.map((dado) => {

        if (dado.tipo === "comercial") {

            return new VooComercial(
                dado.id,
                dado.qtd
            );

        } else if (dado.tipo === "carga") {

            return new VooCarga(
                dado.id,
                dado.qtd
            );

        }

        return new Voo(dado.id);

    });


    voosProcessados.forEach((voo) => {

        const div = document.createElement("div");

        div.className = "card";

        div.innerHTML = `
            <h3>${voo.gerarRelatorio()}</h3>
        `;

        painel.appendChild(div);

    });

}

iniciarRadar();