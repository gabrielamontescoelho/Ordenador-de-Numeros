function pegarValores() {
    let v1 = document.getElementById('num1').value;
    let v2 = document.getElementById('num2').value;
    let v3 = document.getElementById('num3').value;
    let caixaErro = document.getElementById('mensagem-erro'); 

    if (v1 === "" || v2 === "" || v3 === "") {
        caixaErro.innerText = "Preencha os 3 campos antes de continuar!";
        
        setTimeout(() => {
            caixaErro.innerText = "";
        }, 3000);
    } else {
        caixaErro.innerText = "";
        exibirNumeros(Number(v1), Number(v2), Number(v3));
    }
}

function exibirNumeros(a, b, c) {
    let ordem = "";
    
    if (a <= b && a <= c) { 
        if (b <= c) {
            ordem = `${a}, ${b}, ${c}`;
        } else {
            ordem = `${a}, ${c}, ${b}`;
        }
    } else if (b <= a && b <= c) {
        if (a <= c) {
            ordem = `${b}, ${a}, ${c}`;
        } else {
            ordem = `${b}, ${c}, ${a}`;
        }
    } else {
        if (a <= b) {
            ordem = `${c}, ${a}, ${b}`;
        } else {
            ordem = `${c}, ${b}, ${a}`;
        }
    }

    document.getElementById('resultado').innerText = ordem;
}

function limpar() {
    document.getElementById('num1').value = "";
    document.getElementById('num2').value = "";
    document.getElementById('num3').value = "";
    document.getElementById('resultado').innerText = "---";
    document.getElementById('mensagem-erro').innerText = ""; 
}