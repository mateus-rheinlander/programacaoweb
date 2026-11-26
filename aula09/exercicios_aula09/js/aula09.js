const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 7. Cartão de apresentação
let nome = "Ana";
let idade = 16;
let cidade = "Sapucaia do Sul";
let curso = "Desenvolvimento de Sistemas";

console.log(`Eu sou ${nome}, tenho ${idade} anos, moro em ${cidade} e estudo ${curso}.\n`);

// 8. Troca de potes
let a = 1;
let b = 2;

// Terceiro pote (variável auxiliar)
let temp = a;
a = b;
b = temp;

console.log("a =", a); // 2
console.log("b =", b); // 1
console.log("");

// 9. Conversor de temperatura
rl.question("Digite a temperatura em °C: ", (resposta) => {
    const celsius = Number(resposta);
    const fahrenheit = celsius * 1.8 + 32;
    console.log(`${celsius}°C = ${fahrenheit}°F\n`);

    // 10. Média do trimestre
    rl.question("Digite a 1ª nota: ", (n1) => {
        rl.question("Digite a 2ª nota: ", (n2) => {
            rl.question("Digite a 3ª nota: ", (n3) => {
                const nota1 = Number(n1);
                const nota2 = Number(n2);
                const nota3 = Number(n3);

                // Cuidado com a ordem: primeiro soma, depois divide
                const media = (nota1 + nota2 + nota3) / 3;
                console.log(`Média: ${media.toFixed(2)}\n`);

                // 11. Rachando a pizza
                rl.question("Valor total da conta: ", (totalStr) => {
                    rl.question("Número de amigos: ", (amigosStr) => {
                        const total = Number(totalStr);
                        const amigos = Number(amigosStr);

                        const valorPorPessoa = total / amigos;
                        console.log(`Cada um paga: R$ ${valorPorPessoa.toFixed(2)}\n`);

                        // 12. Relógio de minutos (Desafio)
                        rl.question("Digite a quantidade de minutos: ", (minStr) => {
                            const minutosTotais = Number(minStr);
                            const horas = Math.floor(minutosTotais / 60);
                            const minutos = minutosTotais % 60;
                            console.log(`${horas}h ${minutos}min`);

                            rl.close();
                        });
                    });
                });
            });
        });
    });
});