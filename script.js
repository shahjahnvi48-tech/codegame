if (document.getElementById("loginForm")) {

    document.getElementById("loginForm").addEventListener("submit", function(e){
        e.preventDefault();
        window.location.href = "choose-language.html";
    });

}