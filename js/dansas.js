function mostrarDanza(){

    var danza = document.getElementById("danza").value;
    var resultado = document.getElementById("resultado");

    if(danza=="morenada"){
        resultado.innerHTML =
        "<h3>Morenada</h3><p>La Morenada es una de las danzas más representativas de Bolivia y muy popular en la Fiesta del Gran Poder.</p>";
    }

    else if(danza=="caporales"){
        resultado.innerHTML =
        "<h3>Caporales</h3><p>Los Caporales es una danza moderna caracterizada por sus saltos y energía.</p>";
    }

    else if(danza=="diablada"){
        resultado.innerHTML =
        "<h3>Diablada</h3><p>La Diablada representa la lucha entre el bien y el mal mediante vistosos trajes.</p>";
    }

    else if(danza=="tobas"){
        resultado.innerHTML =
        "<h3>Tobas</h3><p>Los Tobas es una danza guerrera caracterizada por movimientos ágiles y rápidos.</p>";
    }

    else{
        resultado.innerHTML =
        "<p>Seleccione una danza.</p>";
    }

}