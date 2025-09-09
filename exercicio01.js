const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite um número inteiro positivo: ", (num) => {
    const n = parseInt(num);
    const raiz = Math.sqrt(n);

    console.log(Number.isInteger(raiz) 
        ? `${n} é quadrado perfeito ( ${raiz} * ${raiz} = ${n} )`
        : `${n} não é quadrado perfeito.`);
        
    rl.close();
});