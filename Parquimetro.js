class Parquimetro {

    constructor (valor) {
        this.valor = valor;
    }

    calcularTempo() {

        if (this.valor < 1.00) {
            return {
                mensagem: "Valor insuficiente. Mínimo R$ 1,00",
                tempo: 0,
                troco: this.valor
            };
        }

        if (this.valor >= 3.00) {
            return {
                mensagem: "Tempo máximo permitido",
                tempo: 120,
                troco: this.valor - 3.00
            };
        }

        if (this.valor >= 1.75) {
            return {
                mensagem: "Tempo concedido",
                tempo: 60,
                troco: this.valor - 1.75
            };
        }

        if (this.valor >= 1.00) {
            return {
                mensagem: "Tempo concedido",
                tempo: 30,
                troco: this.valor - 1.00
            };
        }
    }
}

// Interação com o HTML
document.getElementById("btnCalcular").addEventListener("click", () => {

    const valorDigitado = parseFloat(document.getElementById("valor").value);

    const parquimetro = new Parquimetro(valorDigitado);

    const resultado = parquimetro.calcularTempo();

    const divResultado = document.getElementById("resultado");

    divResultado.innerHTML = `
        <p>${resultado.mensagem}</p>
        <p>Tempo: ${resultado.tempo} minutos</p>
        <p>Troco: R$ ${resultado.troco.toFixed(2)}</p>
    `;
});