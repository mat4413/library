const myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    
    this.id = crypto.randomUUID()
}

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);

    myLibrary.push(newBook)
}



//funcion que recorra el array y por cada libro lo muestre en la pagina
function showBook () {
    const listBody = document.querySelector("tbody");
    listBody.innerHTML = "";

    myLibrary.forEach((book, index) => {
        

        const bookRow = document.createElement("tr");

        const bookName = document.createElement("td");
        bookName.textContent = book.title;

        const bookAuthor = document.createElement("td");
        bookAuthor.textContent = book.author;

        const bookPages = document.createElement("td");
        bookPages.textContent = book.pages;

        const bookRead = document.createElement("td");
        bookRead.classList.add("readColumn");

        const readContainer = document.createElement("div");
        readContainer.textContent = book.read;

        const readBtn = document.createElement("div");
        readBtn.classList.add("checkbox-wrapper-64");

        const label = document.createElement("label");
        label.classList.add("switch");

        const input = document.createElement("input");
        input.type = "checkbox";
        input.id = book.id;
        input.value = 1;
        input.checked = (book.read === "Yes");

        input.addEventListener("change", () => {
            book.read = input.checked ? "Yes" : "No";
            readContainer.textContent = book.read;
        });

        const span = document.createElement("span");
        span.classList.add("slider");

        label.appendChild(input);
        label.appendChild(span);
        readBtn.appendChild(label);
        bookRead.appendChild(readContainer);
        bookRead.appendChild(readBtn);

        bookRow.appendChild(bookName);
        bookRow.appendChild(bookAuthor);
        bookRow.appendChild(bookPages);
        bookRow.appendChild(bookRead);

        const deleteCell = document.createElement("td");
        deleteCell.classList.add("deleteCell")
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("deleteBtn");

        deleteBtn.addEventListener("click", () => {
            myLibrary.splice(index, 1);
            showBook();
        });

        deleteCell.appendChild(deleteBtn);
        bookRow.appendChild(deleteCell);
            listBody.appendChild(bookRow)
      

      
    });
}


const title = document.querySelector("#title");
const author = document.querySelector("#author");
const pages = document.querySelector("#pages");
const read = document.querySelector("#read");
const btnCheck = document.querySelector("input[type='checkbox']")

function ifRead () {
    if (read.checked == true) {
        return "Yes"
    } else {
        return "No"
    };
};




//Agregar el libro luego de llenar el formulario
const addBtn = document.querySelector(".addBtn");


addBtn.addEventListener("click", function(event) {
    event.preventDefault();

    const bookTitle = title.value;
    const bookAuthor = author.value;
    const bookPages = pages.value;
    const bookRead = ifRead();
           



    addBookToLibrary(bookTitle, bookAuthor, bookPages, bookRead)
    showBook();
    
})


