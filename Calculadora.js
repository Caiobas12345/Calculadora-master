
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const formatar = new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 8
});

function perguntar(pergunta) {
    return new Promise(resolve => {
        rl.question(pergunta, resposta => {
            resolve(resposta);
        });
    });
}

async function pedirNumero(pergunta) {
    while (true) {
        const resposta = await perguntar(pergunta);
        const numero = Number(resposta.trim().replace(",", "."));

        if (resposta.trim() !== "" && Number.isFinite(numero)) {
            return numero;
        }

        console.log("\nValor invalido! Digite um numero valido.\n");
    }
}

function calcularFatorial(numero) {
    if (!Number.isInteger(numero) || numero < 0 || numero > 170) {
        return "Digite um inteiro entre 0 e 170.";
    }

    let resultado = 1;

    for (let i = 1; i <= numero; i++) {
        resultado *= i;
    }

    return resultado;
}

function calcularLogaritmo(numero) {
    if (numero <= 0) {
        return "O numero precisa ser maior que zero.";
    }

    return Math.log10(numero);
}

function calcularJuros(capital, taxa, tempo) {
    return capital * (taxa / 100) * tempo;
}

function calcularArea(base, altura) {
    return base * altura;
}

function calcularTrigonometria(angulo) {
    const radianos = angulo * (Math.PI / 180);

    const seno = Math.sin(radianos);
    const cosseno = Math.cos(radianos);

    return {
        seno,
        cosseno,
        tangente: Math.abs(cosseno) < 1e-12
            ? null
            : seno / cosseno
    };
}

function calcularMatrizesEDeterminantes(a, b, c, d) {
    return (a * d) - (b * c);
}

function calcularSistemasLineares(a, b, c, d, e, f) {
    const determinante = (a * e) - (b * d);
    const determinanteX = (c * e) - (b * f);
    const determinanteY = (a * f) - (c * d);

    const tolerancia = Number.EPSILON *
        Math.max(1, Math.abs(a * e), Math.abs(b * d)) * 10;

    if (Math.abs(determinante) <= tolerancia) {
        const toleranciaX = Number.EPSILON *
            Math.max(1, Math.abs(c * e), Math.abs(b * f)) * 10;

        const toleranciaY = Number.EPSILON *
            Math.max(1, Math.abs(a * f), Math.abs(c * d)) * 10;

        if (
            Math.abs(determinanteX) <= toleranciaX &&
            Math.abs(determinanteY) <= toleranciaY
        ) {
            return "Sistema com infinitas solucoes.";
        }

        return "Sistema sem solucao.";
    }

    return {
        x: determinanteX / determinante,
        y: determinanteY / determinante
    };
}

function calcularGeometriaAnalitica(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
}

function calcularEstatisticaBasica(numeros) {
    if (numeros.length === 0) {
        return null;
    }

    const soma = numeros.reduce(
        (total, numero) => total + numero,
        0
    );

    return soma / numeros.length;
}

function titulo(texto) {
    console.log("\n");
    console.log("==========================================");
    console.log("             " + texto);
    console.log("==========================================");
}

function resultado(texto, valor) {
    console.log("\n------------------------------------------");
    console.log("                 RESULTADO");
    console.log("------------------------------------------");

    if (typeof valor === "number") {
        console.log(texto + formatar.format(valor));
    } else {
        console.log(texto + valor);
    }

    console.log("------------------------------------------");
}

async function iniciarCalculadora() {
    let opcao = "";

    try {
        do {
            titulo("CALCULADORA MASTER");

            console.log("[1]  Fatorial");
            console.log("[2]  Logaritmo");
            console.log("[3]  Juros simples");
            console.log("[4]  Area");
            console.log("[5]  Trigonometria");
            console.log("[6]  Matrizes e determinantes");
            console.log("[7]  Sistemas lineares");
            console.log("[8]  Geometria analitica");
            console.log("[9]  Estatistica basica");
            console.log("[0]  Sair");

            console.log("------------------------------------------");

            opcao = (await perguntar("Escolha uma opcao: ")).trim();

            switch (opcao) {
                case "1": {
                    titulo("CALCULAR FATORIAL");

                    const numero = await pedirNumero("Digite um numero: ");

                    resultado(
                        "Fatorial: ",
                        calcularFatorial(numero)
                    );

                    break;
                }

                case "2": {
                    titulo("CALCULAR LOGARITMO");

                    const numero = await pedirNumero("Digite um numero: ");

                    resultado(
                        "Logaritmo: ",
                        calcularLogaritmo(numero)
                    );

                    break;
                }

                case "3": {
                    titulo("CALCULAR JUROS SIMPLES");

                    const capital = await pedirNumero("Capital: R$ ");
                    const taxa = await pedirNumero("Taxa (%): ");
                    const tempo = await pedirNumero("Tempo: ");

                    resultado(
                        "Juros: R$ ",
                        calcularJuros(capital, taxa, tempo)
                    );

                    break;
                }

                case "4": {
                    titulo("CALCULAR AREA");

                    const base = await pedirNumero("Base: ");
                    const altura = await pedirNumero("Altura: ");

                    resultado(
                        "Area: ",
                        calcularArea(base, altura)
                    );

                    break;
                }

                case "5": {
                    titulo("TRIGONOMETRIA");

                    const angulo = await pedirNumero("Angulo em graus: ");
                    const calculo = calcularTrigonometria(angulo);

                    console.log("\nRESULTADOS:");

                    resultado("Seno: ", calculo.seno);
                    resultado("Cosseno: ", calculo.cosseno);

                    if (calculo.tangente === null) {
                        resultado("Tangente: ", "Indefinida");
                    } else {
                        resultado("Tangente: ", calculo.tangente);
                    }

                    break;
                }

                case "6": {
                    titulo("MATRIZES E DETERMINANTES");

                    const a = await pedirNumero("Valor de A: ");
                    const b = await pedirNumero("Valor de B: ");
                    const c = await pedirNumero("Valor de C: ");
                    const d = await pedirNumero("Valor de D: ");

                    resultado(
                        "Determinante: ",
                        calcularMatrizesEDeterminantes(a, b, c, d)
                    );

                    break;
                }

                case "7": {
                    titulo("SISTEMAS LINEARES");

                    console.log("Equacoes: ax + by = c");
                    console.log("           dx + ey = f\n");

                    const a = await pedirNumero("Valor de a: ");
                    const b = await pedirNumero("Valor de b: ");
                    const c = await pedirNumero("Valor de c: ");
                    const d = await pedirNumero("Valor de d: ");
                    const e = await pedirNumero("Valor de e: ");
                    const f = await pedirNumero("Valor de f: ");

                    const resposta = calcularSistemasLineares(
                        a, b, c, d, e, f
                    );

                    if (typeof resposta === "string") {
                        resultado("Situacao: ", resposta);
                    } else {
                        resultado("Valor de X: ", resposta.x);
                        resultado("Valor de Y: ", resposta.y);
                    }

                    break;
                }

                case "8": {
                    titulo("GEOMETRIA ANALITICA");

                    const x1 = await pedirNumero("X1: ");
                    const y1 = await pedirNumero("Y1: ");
                    const x2 = await pedirNumero("X2: ");
                    const y2 = await pedirNumero("Y2: ");

                    resultado(
                        "Distancia: ",
                        calcularGeometriaAnalitica(x1, y1, x2, y2)
                    );

                    break;
                }

                case "9": {
                    titulo("ESTATISTICA BASICA");

                    console.log("Separe os numeros por ponto e virgula.");
                    console.log("Exemplo: 10; 20; 30; 40");
                    console.log("Decimais podem usar virgula.\n");

                    const entrada = await perguntar("Digite os numeros: ");

                    const partes = entrada.split(";").map(n => n.trim());

                    if (
                        entrada.trim() === "" ||
                        partes.some(n => n === "" || !Number.isFinite(Number(n.replace(",", "."))))
                    ) {
                        resultado("Erro: ", "Lista de numeros invalida.");
                        break;
                    }

                    const numeros = partes.map(n =>
                        Number(n.replace(",", "."))
                    );

                    resultado(
                        "Quantidade de numeros: ",
                        numeros.length
                    );

                    resultado(
                        "Media: ",
                        calcularEstatisticaBasica(numeros)
                    );

                    break;
                }

                case "0": {
                    titulo("ENCERRANDO SISTEMA");

                    console.log("Obrigado por utilizar a Calculadora Master!");

                    break;
                }

                default: {
                    console.log("\nOpcao invalida! Escolha de 0 a 9.");

                    break;
                }
            }

            if (opcao !== "0") {
                await perguntar("\nPressione ENTER para continuar...");
            }

        } while (opcao !== "0");

    } finally {
        rl.close();
    }
}

iniciarCalculadora().catch(erro => {
    console.error("Erro ao executar a calculadora:", erro.message);
    rl.close();
});
