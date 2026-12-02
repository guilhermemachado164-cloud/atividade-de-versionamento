
const quantidade=5,unidade=100,desconto=10;

let valor=quantidade*unidade;

console.log("valor da compra foi de "+valor+" reais");

    if(valor > 100)
        {
        let valordescontado = valor/(100/desconto);
        console.log("compra acima de 100 reais,desconto de "+valordescontado+" reais aplicado")
        let valorfinal=valor-valordescontado
        console.log("total da compra foi de "+valorfinal+" reais")
        }

    else if(valor <= 100)
    {
        let valordescontado = 0;
        console.log(valordescontado+" reais de desconto");
    }
    
