function animar(id, valorFinal){
    let atual = 0;

    const intervalo = setInterval(() => {

        atual += Math.ceil(valorFinal / 100);

        if(atual >= valorFinal){
            atual = valorFinal;
            clearInterval(intervalo);
        }

        document.getElementById(id).innerText = atual;

    }, 20);
}

window.onload = () => {
    animar("agua", 5000);
    animar("residuos", 1200);
    animar("alimentos", 800);
};

function calcular(){

    let kg = Number(document.getElementById("kg").value);

    if(kg <= 0 || isNaN(kg)){
        document.getElementById("resultado").innerHTML =
        "Digite um valor válido.";
        return;
    }

    let adubo = kg * 0.6;

    document.getElementById("resultado").innerHTML =
    `🌱 ${kg} kg de resíduos podem gerar aproximadamente <b>${adubo.toFixed(1)} kg</b> de adubo orgânico.`;
}