const apiKey = "a7185c5e"; //Inception
let movie_name =document.getElementById('search_input');//input 
let movie_search=document.getElementById('search_btn');//searchbtn
let results= document.getElementById('container_div');//output div
let name_mov=document.getElementById('h1');
let info= document.getElementById('paragraph')
 movie_search.addEventListener('click',()=>{
let movie_name_value=movie_name.value.trim();//value from input
    fetch(`https://www.omdbapi.com/?t=${movie_name_value}&apikey=${apiKey}
`)
  .then(res => res.json())
  .then(data =>{
    if (data.Response === "False") {
      name_mov.innerHTML = "Movie not found 😢";
      info.innerHTML = "";
      return;
    }
   results.innerHTML="";
    let title= data.Title;
    let year = data.Year;
    let rate= data.imdbRating;
    let released= data.Released;
    let time= data.Runtime;
    let poster= data.Poster;
    let genre = data.Genre;
    let actors=data.Actors;
    let awards= data.Awards;
    let plot=data.Plot;


   if (movie_name_value.toLowerCase() === title.toLowerCase()){
    name_mov.innerHTML=`${title} [${year}]`;
 let img= document.createElement('img');
 img.src=poster;
 img.style.width='200px' ;
 
 
 info.innerHTML=`This movie released in ${released} and got ${awards} .
 Actors : ${actors} . 
 Rate : ${rate}.
 Genre : ${genre} .
 Time : ${time}.
 plot :${plot} `;
  results.appendChild(img );
  results.appendChild(name_mov);
  results.appendChild(info);
  
   }
 
console.log(data);

 });

if (movie_name_value ===""){
alert("please enter a movie name !!");

}
});


