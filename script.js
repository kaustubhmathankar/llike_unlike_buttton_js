let btn = document.querySelector("#btn");
let unlikebtn = document.querySelector("#dislike-icon");
let likebtn = document.querySelector("#like-icon");
let tg = document.querySelector("#tag");
let flag = true;

btn.addEventListener("click", function(){

    if(flag == true){
        likebtn.style.display = "block";
        btn.textContent = "Unlike";
        unlikebtn.style.display = "none";
        tg.textContent = "You liked this post.";
        flag = false;
    }
    else{
        likebtn.style.display = "none";
        unlikebtn.style.display = "block";
        btn.textContent = "Like";
        tg.textContent = "You unliked this post.";
        flag = true;
    }


})