let contadorA = 0
let contadorB = 0

const lutadores = [
    'imagens/naruto.png',
    'imagens/sasuke.png',
    'imagens/kakashi.png',
    'imagens/sakura.png',
    'imagens/itachi.png',
    'imagens/hinata.png',
    'imagens/gaara.png',
    'imagens/jiraya.png'
]

function proximo(contador, lista){
if(contador < lista.length -1){
    return contador + 1
} else{
    return contador = 0
}
}

function anterior(contador, lista){
if(contador > 0){
    return contador - 1
}else{
    return contador = lista.length - 1
}
}

function atualizarImagem(id, contador){
    document.getElementById(id).src = lutadores[contador]
}

function proximoA(){
    contadorA = proximo(contadorA, lutadores)
    atualizarImagem('lutador1', contadorA)
}

function anteriorA(){
     contadorA = anterior(contadorA, lutadores)
    atualizarImagem('lutador1', contadorA)
}

function proximoB(){
    contadorB = proximo(contadorB, lutadores)
    atualizarImagem('lutador2', contadorB)
}

function anteriorB(){
     contadorB = anterior(contadorB, lutadores)
    atualizarImagem('lutador2', contadorB)
}