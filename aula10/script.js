// ============================================
// NÍVEL 1 — FAZENDO CONTAS
// ============================================

// Ex. 01 — Média de duas notas
console.log("=== Ex. 01 ===");
let nota1 = 8;
let nota2 = 6;
let media = (nota1 + nota2) / 2;
console.log(`Média: ${media}`);

// Ex. 02 — Conta do lanche
console.log("\n=== Ex. 02 ===");
let lanche = 32;
let bebida = 8;
let pessoas = 4;
let total = lanche + bebida;
let cadaUm = total / pessoas;
console.log(`Total: ${total}`);
console.log(`Cada um paga: ${cadaUm}`);

// Ex. 03 — Par ou ímpar?
console.log("\n=== Ex. 03 ===");
let numero = 15;
let ehPar = numero % 2 === 0;
console.log(`É par? ${ehPar}`);

// Ex. 04 — Minutos em horas
console.log("\n=== Ex. 04 ===");
let minutos = 135;
let horas = Math.floor(minutos / 60);
let minRestantes = minutos % 60;
console.log(`${horas} h e ${minRestantes} min`);

// ============================================
// NÍVEL 2 — ATUALIZANDO O POTE
// ============================================

// Ex. 05 — Cofrinho
console.log("\n=== Ex. 05 ===");
let saldo = 50;
let deposito = 30;
let saque = 25;
console.log(`Saldo inicial: ${saldo}`);
saldo += deposito;
console.log(`Depois do depósito: ${saldo}`);
saldo -= saque;
console.log(`Saldo final: ${saldo}`);

// Ex. 06 — Placar do jogo
console.log("\n=== Ex. 06 ===");
let pontos = 0;
let acertos = 7;
pontos += acertos * 10;
console.log(`Pontos dos acertos: ${pontos}`);
pontos++;
console.log(`Com bônus: ${pontos}`);

// ============================================
// NÍVEL 3 — PERGUNTAS DE SIM OU NÃO
// ============================================

// Ex. 07 — Passou de ano?
console.log("\n=== Ex. 07 ===");
let n1 = 5;
let n2 = 6.5;
let mediaNotas = (n1 + n2) / 2;
let aprovado = mediaNotas >= 6;
console.log(`Média: ${mediaNotas}`);
console.log(`Aprovado? ${aprovado}`);

// Ex. 08 — Texto ou número?
console.log("\n=== Ex. 08 ===");
let num = 7;
let texto = "7";
console.log(`numero === 7? ${num === 7}`);
console.log(`numero === texto? ${num === texto}`); // false porque um é number e o outro é string
console.log(`numero === Number(texto)? ${num === Number(texto)}`);

// Ex. 09 — Adivinhe o número secreto
console.log("\n=== Ex. 09 ===");
const secreto = 42;
let palpite = 30;
console.log(`Acertou? ${palpite === secreto}`);
console.log(`Palpite é maior? ${palpite > secreto}`);
console.log(`Palpite é menor? ${palpite < secreto}`);

// ============================================
// NÍVEL 4 — JUNTANDO PERGUNTAS
// ============================================

// Ex. 10 — Turma do técnico
console.log("\n=== Ex. 10 ===");
let idade = 16;
let podeEntrarTurma = idade >= 14 && idade <= 17;
console.log(`Pode entrar na turma? ${podeEntrarTurma}`);

// Ex. 11 — Entrada no show
console.log("\n=== Ex. 11 ===");
let idadeShow = 17;
let temAutorizacao = true;
let podeEntrarShow = idadeShow >= 18 || temAutorizacao;
console.log(`Pode entrar? ${podeEntrarShow}`);

// Ex. 12 — Frete grátis
console.log("\n=== Ex. 12 ===");
let valorCompra = 80;
let clienteVip = false;
let freteGratis = valorCompra >= 100 || clienteVip;
let vaiPagarFrete = !freteGratis;
console.log(`Frete grátis? ${freteGratis}`);
console.log(`Vai pagar frete? ${vaiPagarFrete}`);

// ============================================
// DESAFIO — CALCULADORA DE TERMINAL
// ============================================

// Ex. 13
console.log("\n=== Ex. 13 ===");
let a = 10;
let b = 3;

console.log(`Soma: ${a + b}`);
console.log(`Subtração: ${a - b}`);
console.log(`Multiplicação: ${a * b}`);
console.log(`Divisão: ${a / b}`);
console.log(`Resto: ${a % b}`);

console.log(`a === b? ${a === b}`);
console.log(`a !== b? ${a !== b}`);
console.log(`a > b? ${a > b}`);
console.log(`a < b? ${a < b}`);
console.log(`a >= b? ${a >= b}`);
console.log(`a <= b? ${a <= b}`);

let ambosPares = a % 2 === 0 && b % 2 === 0;
console.log(`Ambos pares? ${ambosPares}`);