
const quantidade=5,unidade=10,desconto=10;

let valor=quantidade*unidade;

console.log(valor);

    if(valor > 100)
        {
        let valordescontado = valor/(100/desconto);
        console.log(valordescontado)
        let valorfinal=valor-valordescontado
        console.log(valorfinal)
        }

    else if(valor <= 100)
    {
        let valordescontado = 0;
        console.log(valordescontado);
    }
    
