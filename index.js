
//     <!-- 1. 🎬 Movie Watchlist

// მიზანი:
// მომხმარებელი ამატებს ფილმებს სიაში.

// ფუნქციონალი:

// * ფილმის სახელის შეყვანა
// * “დამატება” ღილაკი
// * ფილმების სიის ჩვენება
// * წაშლა
// * LocalStorage-ში შენახვა5,10,8vera

let movie=JSON.parse(localStorage.getItem("movie"))|| []
showmovie()

function addMovie(){
    let film=document.getElementById("moviesearch").value;
    movie.push(film)
    localStorage.setItem("movie",JSON.stringify(movie))
  showmovie()
}

function showmovie(){
    let list=document.getElementById("movieList");
    list.innerHTML="";
    movie.forEach(function(movie,i){
        list.innerHTML+=
        "<li>"+
        movie+
        "<button onclick='removeMovie(" + i + ")'>X</button>" +"</li>"
    })
}

function removeMovie(i){
   movie.splice(i,1);

     localStorage.setItem("movie",JSON.stringify(movie))
   showmovie()
}
