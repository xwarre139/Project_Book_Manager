let bookshelf = ["Purple Shadow", "Elemental Elucidation of Riding", "A Study on Cloud Castles", "The Fatal Revelations of the Witch Hunter"];

let textbox = document.getElementById("addBook");
let output = document.getElementById("bookList");

function Unshifting(){
    let string = textbox.value;
    if (bookshelf.includes(string) == false && string !=" ") {

        bookshelf.unshift(string);
        console.log(bookshelf);
        displayBooks();
    }
}


function Push(){
   let string = textbox.value;

   if(bookshelf.includes(string) == false && string != " "){

    bookshelf.push(string);
    console.log(bookshelf)
    displayBooks();
   }
}

function Shift(){
   bookshelf.shift();
   console.log(bookshelf);
   displayBooks();
}

function Pop(){
   bookshelf.pop();
   console.log(bookshelf);
   displayBooks();
}

let html = ``;

function displayBooks(){
    if(bookshelf.length == 0){
        html = `<p>No Books On Shelf</p>`
    }else{
        html = `
        <h4>Start Of Book Shelf</h4>
        <ol>
        `;
        for(let i = 0; i < bookshelf.length; i++){
            html += `
            <li> ${bookshelf[i]} </li>
            `;
        }

        html +=`
        </ol>
        <h4>End Of Book Shelf</h4>
        `;
    }
    if(html === `<h4>End Of Book Shelf</h4>`){
        html =``;
    }
    console.log(html);
    output.innerHTML = html;
}

displayBooks()