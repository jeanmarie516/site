var addToDoButton = document.getElementById('addToDo');
var ToDoContainer = document.getElementById('ToDoContainer');
var inputField = document.getElementById('inputField');

addToDoButton.onclick = function(){
    //verifier si l'input n'est pas vide
    if(inputField.value != ""){
        //si l'input n'est pas vide , créer un paragraphe
        var paragraph =document.createElement('p')
    }
    //valorisé ce paragraphe avec le contenu de l'input
    paragraph.innerText = inputField.value ;

    //stylisé le paragraphe
    paragraph.classList.add('paragraphe_style');

    //insérer le paragraphe dans l'élement ToDoContainer
    ToDoContainer.appendChild(paragraph);

    //vidé l'input quand le paragraphe est ajouté
    inputField.value = "";

    //barré le paragraphe quand on clique dessus
    paragraph.addEventListener('click',function(){
        paragraph.classList.add('paragraph_click');
    })

    //supprimer la tâche quand on double clik sur la tâche

    paragraph.addEventListener('dblclick',function(){
        ToDoContainer.removeChild(paragraph);
    })
}