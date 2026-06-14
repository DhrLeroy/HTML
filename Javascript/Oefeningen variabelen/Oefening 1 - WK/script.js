function change(e){
    if(e.classList.contains("focus")){
        e.classList.remove("focus");
    }
    else{
        e.classList.add("focus")
    }
}