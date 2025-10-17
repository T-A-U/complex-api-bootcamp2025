document.querySelector('button').addEventListener('click',searchAnime )
document.querySelector(`.userInput`)
let userInput = document.querySelector(`.userInput`)
let mangaList = document.querySelector(`#mangaList`)

function searchAnime(){ 
    const url =`https://api.jikan.moe/v4/anime?q=${userInput.value}`


    fetch(url)
    .then(res => res.json()) // parse response as JSON
    .then(data => {
    console.log(data)
           let demographics = data.data[0].demographics[0].name

             const url2 = `https://kitsu.io/api/edge/anime?filter[categories]=`+demographics
                fetch(url2)
                .then(res => res.json()) // parse response as JSON
                .then(data2 => {
                console.log(data2)
                let url3 = data2.links.first
                fetch(url3)
                .then(res => res.json())
                .then(data3 => {
                //data3.attribute has all the information i need,now use that to render things on screen like "slug" for title  
                
            for (let i = 0; i < data3.data.length; i++) {
                let currentManga = data3.data[i]
                displayManga(currentManga)
                }


            //  document.querySelector('img').src=data.image
            // for (let i = 0; i < data2.data.length; i++) {
            //     console.log(data2.data[i]);
            //     let currentManga = data2.data[i];
            //     let link = currentManga.links.self
            //     console.log(link)
            //     fetch(link)
            //     .then(res => res.json())
            //     .then(data3 => console.log(data3))
            //   } 
            //this for loop did not work

            // document.querySelector('iframe').src = data.url
           


                }) 
            })         

})
.catch(err => {
    console.log(`error ${err}`)
});

}


function displayManga(data){
    
/* Shawn made me create a function to display cards*/
    let title= data.attributes.canonicalTitle
    let image= data.attributes.posterImage.large
    let youtube= data.attributes.youtubeVideoId
mangaList.innerHTML += `
<section class="card">
    <a target="_blank" href="https://www.youtube.com/watch?v=${youtube}">
        <h2>${title}</h2>
    </a>
    <img src="${image}"/>
</section>
`
}

function clearManga(){
    mangaList.innerHTML = ""
}

//now style it, made with a lot of help and it still took forever. This is frustrating.