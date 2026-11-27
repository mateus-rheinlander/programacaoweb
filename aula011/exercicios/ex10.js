let precoIngresso = 40;
let idade = 15; // Teste também com 30
let ehEstudante = false;

if (idade < 18 || idade >= 60 || ehEstudante) {
  console.log(`Meia-entrada: R$ ${precoIngresso / 2}`);
} else {
  console.log(`Inteira: R$ ${precoIngresso}`);
}