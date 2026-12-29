function resultados(){
    var ano = new Date().getFullYear()
    var data = Number(window.document.getElementById('anodn').value)
    var res = window.document.getElementById('resultado')
    if(data > ano){
        window.alert('erro')
    } else{
        var sexo = document.getElementsByName('radios');
        var idade = ano - data;
        var genero = '';
        var imagem = document.createElement('img')
        imagem.setAttribute('id','foto')

        if(sexo[0].checked){
            genero = 'homem'
            if(idade >= 0 && idade < 10){
                imagem.setAttribute('src','foto/foto-bebe-m.png')
            } else if (idade > 10 && idade <21) {
                imagem.setAttribute('src','foto/foto-jovem-m.png')
            } else if (idade >21 && idade <50) {
                imagem.setAttribute('src','foto/foto-adulto-m.png')
            } else {
                imagem.setAttribute('src','foto/foto-idoso-m.png')
            }

        } else if(sexo[1].checked){
            genero = 'mulher'
            if(idade >= 0 && idade < 10){
                imagem.setAttribute('src','foto/foto-bebe-f.png')
            } else if (idade > 10 && idade <21) {
                imagem.setAttribute('src','foto/foto-jovem-f.png')
            } else if (idade >21 && idade <50) {
                imagem.setAttribute('src','foto/foto-adulto-f.png')
            } else {
                imagem.setAttribute('src','foto/foto-idoso-f.png')
            }

        }
        res.innerHTML=`${genero} com ${idade} anos`;
        res.style.textAlign='center'
        res.appendChild(imagem)
    }
}