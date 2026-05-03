function calcular(op) {
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;

    if (n1 == "" || n2 == "") {
        document.getElementById("resultado").innerText = "Preencha os campos!";
        return;
    }

    n1 = parseFloat(n1);
    n2 = parseFloat(n2);

    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("resultado").innerText = "Digite números válidos!";
        return;
    }

    let r;

    if (op == "+") r = n1 + n2;
    else if (op == "-") r = n1 - n2;
    else if (op == "*") r = n1 * n2;
    else if (op == "/") {
        if (n2 == 0) {
            document.getElementById("resultado").innerText = "Não pode dividir por 0!";
            return;
        }
        r = n1 / n2;
    }

    document.getElementById("resultado").innerText = "Resultado: " + r;
}