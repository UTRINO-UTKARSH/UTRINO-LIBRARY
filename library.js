let search = document.getElementById("search")
alert("IF YOU WANT DETAILS ABOUT A SPECIFIC BOOK \n THEN SEARCH IT WITH IT'S AUTHOR'S NAME\n Eg: HARRY POTTER BY J.K ROWLING etc\n Enjoy the page , i know there is nothing much😶‍🌫️💀💀\n But new features coming soon🫡🫡")
search.addEventListener("click",function(){
    async function brook() {
            let books = document.getElementById("books").value
            let data = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${books}&maxResults=5`)
            let info = await data.json()
            let all_data =info.items[0].volumeInfo 
            console.log(all_data)
            if (books){
                let div1= document.getElementById("Content")
                let image = document.getElementById("img")
                let aurthor = document.getElementById("Aurthor")
                let Title = document.getElementById("Title")
                let Des = document.getElementById("Des")
                let Date = document.getElementById("date")
                let By = document.getElementById("by")
                Title.innerText = all_data.title
                Des.innerText = all_data.description
                Date.innerText = all_data.publishedDate
                By.innerText = all_data.publisher
                let imgUrl = all_data.imageLinks?.extraLarge 
          || all_data.imageLinks?.large 
          || all_data.imageLinks?.medium 
          || all_data.imageLinks?.thumbnail 
          || "";
                aurthor.innerText = all_data.authors
                image.src = imgUrl
                div1.prepend(image)
                document.body.appendChild(div1)
               
                if(By.innerText === "undefined"){
                    By.innerText = "Sorry we don't have the record for that🙇🙇🙇"
                }
            }

        }
        brook()
    })