let valorCompra = 80;
let clienteVip = true; // Teste também com false

if (valorCompra >= 100 || clienteVip) {
  console.log("Frete grátis!");
} else {
  console.log("Frete: R$ 15");
}