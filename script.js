// FILMES
let filmes = [

    {
    titulo: "DBZ a batalha nos dois mundos",
    imagem: "DBZ.jpg",
    descricao: "é um filme focado em Gohan, que precisa proteger a Terra de Bojack, um vilão libertado após a morte do Sr. Kaioh. O filme mostra um torneio de artes marciais intergaláctico com os Guerreiros Z, destacando a ação e a fusão de Goku com o outro mundo"
    },

    {
        titulo: "Demon Slayer castelo infinito",
        imagem: "CASTELO INFINITO.jpg",
        descricao: "é o primeiro filme da trilogia final que adapta o arco da batalha definitiva"
    }
    
    ];
    
    // SÉRIES
    let series = [

    {
    titulo: "Blue Lock",
    imagem: "BLUE LOCK.jpg",
    descricao: "é um anime/mangá de esporte (spokon) com toques de battle royale, focado na criação do maior centroavante do mundo para o Japão ganhar a Copa."
    },

    {
        titulo: "Haikyuu",
        imagem: "HAIKYUU.jpg",
        descricao: "é um mangá/anime shonen aclamado que foca no vôlei, girando em torno de Shoyo Hinata, um jovem apaixonado pelo esporte que busca superar sua baixa estatura para se tornar o melhor"
    }
    
    ];
    
    function mostrar(){
    
    let listaFilmes = document.getElementById("listaFilmes");
    let listaSeries = document.getElementById("listaSeries");
    
    filmes.forEach(function(f){
    
    listaFilmes.innerHTML += `
    <div class="card">
    <img src="${f.imagem}">
    <h3>${f.titulo}</h3>
    <p>${f.descricao}</p>
    </div>
    `;
    
    });
    
    series.forEach(function(s){
    
    listaSeries.innerHTML += `
    <div class="card">
    <img src="${s.imagem}">
    <h3>${s.titulo}</h3>
    <p>${s.descricao}</p>
    </div>
    `;
    
    });
    
    }
    
    mostrar();