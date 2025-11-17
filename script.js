class Author {
    constructor(author, email) {
        this.author = author;
        this.email = email;
    }
}

class Book {
    constructor(name, price, author, email) {
        this.name = name;
        this.price = price;
        this.authorDetails = new Author(author, email);
    }
}

let okBtn = document.getElementById("submitInput");
let addBookBtn = document.getElementById("addBook");
let bookNoInput = document.getElementById("bookNoInput");
let page_1 = document.getElementById("page_1");
let page_2 = document.getElementById("page_2");
let page_3 = document.getElementById("page_3");
const invalidInput = document.getElementById("invalidNoOfBooks");

okBtn.addEventListener("click", function () {
    var div = document.createElement("div");
    invalidInput.innerText = "";

    if (bookNoInput.value == "") {
        div.innerHTML = "Enter No of books";
        invalidInput.appendChild(div);
        invalidInput.style.color = "blue";
        return;
    } else if (isNaN(bookNoInput.value)) {
        div.innerHTML = "Enter Number Only";
        invalidInput.appendChild(div);
        invalidInput.style.color = "red";
        return;
    } else if (bookNoInput.value > 10 || bookNoInput.value < 1) {
        div.innerHTML = "Enter Numbers between 1 and 10";
        invalidInput.appendChild(div);
        invalidInput.style.color = "red";
        return;
    } else {
        page_1.style.display = "none";
        page_2.style.display = "block";
    }
});

let bookInput = document.getElementById("bookName");
let invalidName = document.getElementById("invalidBookName");

let priceInput = document.getElementById("price");
let invalidPrice = document.getElementById("invalidPrice");

let authorInput = document.getElementById("authorName");
let invalidAuthorName = document.getElementById("invalidAuthorName");

let emailInput = document.getElementById("authorEmail");
let invalidEmail = document.getElementById("invalidEmail");

let books = [];
let counter = 0;

addBookBtn.addEventListener("click", function () {
    invalidName.innerHTML = "";
    invalidPrice.innerHTML = "";
    invalidAuthorName.innerHTML = "";
    invalidEmail.innerHTML = "";

    let flag = 0;

    if (!/^[a-zA-Z]{3,}$/.test(bookInput.value)) {
        invalidName.style.display = "block";
        invalidName.style.color = "red";
        invalidName.innerHTML = "Enter valid name";
        flag++;
    }
    if (!/^[0-9]+$/.test(priceInput.value)) {
        invalidPrice.style.display = "block";
        invalidPrice.style.color = "red";
        invalidPrice.innerHTML = "Enter valid Price";
        flag++;
    }
    if (!/^[a-zA-Z]{3,}$/.test(authorInput.value)) {
        invalidAuthorName.style.display = "block";
        invalidAuthorName.style.color = "red";
        invalidAuthorName.innerHTML = "Enter valid name";
        flag++;
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(emailInput.value)) {
        invalidEmail.style.display = "block";
        invalidEmail.style.color = "red";
        invalidEmail.innerHTML = "Enter valid Email";
        flag++;
    }

    if (flag == 0) {
        const name = bookInput.value;
        const price = priceInput.value;
        const author = authorInput.value;
        const email = emailInput.value;

        const newBook = new Book(name, price, author, email);
        books.push(newBook);

        bookInput.value = "";
        priceInput.value = "";
        authorInput.value = "";
        emailInput.value = "";
        counter++;

        document.getElementById("inputAdded").innerText = `${counter} books added`;

        if (counter == bookNoInput.value) {
            page_2.style.display = "none";
            page_3.style.display = "block";
            displayTable();
        }
    }
});

const tableBody = document.getElementById("bookTable").querySelector("tbody");

function displayTable() {
    tableBody.innerHTML = '';

    books.forEach((book, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td class="book">${book.name}</td>
            <td class="book">${book.price}</td>
            <td class="author">${book.authorDetails.author}</td>
            <td class="author">${book.authorDetails.email}</td>
            <td>
                <button onclick="editBook(${index})">Edit</button>
                <button onclick="deleteBook(${index})">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}


function editBook(editIndex) {
    tableBody.innerHTML = '';
    books.forEach((book, index) => {
        if (index == editIndex) {
            const row = document.createElement("tr");
            row.innerHTML = `
            <td class="book"><input id="bookNameEdit" type="text" value="${book.name}"></td>
            <td class="book"><input id="priceEdit" type="text" value="${book.price}"></td>
            <td class="author"><input id="authorNameEdit" type="text" value="${book.authorDetails.author}"></td>
            <td class="author"><input id="authorEmailEdit" type="text" value="${book.authorDetails.email}"></td>
            <td>
                <button onclick="save(${index})">Save</button>
                <button onclick="cancel()">Cancel</button>
            </td>
            `;
            tableBody.appendChild(row);
        } else {
            const row = document.createElement("tr");
            row.innerHTML = `
            <td class="book">${book.name}</td>
            <td class="book">${book.price}</td>
            <td class="author">${book.authorDetails.author}</td>
            <td class="author">${book.authorDetails.email}</td>
            <td>
                <button onclick="editBook(${index})">Edit</button>
                <button onclick="deleteBook(${index})">Delete</button>
            </td>
            `;
            tableBody.appendChild(row);
        }
    });
}

function cancel() {
    displayTable();
}

function save(index) {
    const nameEdit = document.getElementById("bookNameEdit").value;
    const priceEdit = document.getElementById("priceEdit").value;
    const authorEdit = document.getElementById("authorNameEdit").value;
    const emailEdit = document.getElementById("authorEmailEdit").value;

    if (!/^[a-zA-Z]{3,}$/.test(nameEdit)) {
        alert("Invalid Name");
        return;
    }
    if (!/^[0-9]+$/.test(priceEdit)) {
        alert("Invalid Price");
        return;
    }
    if (!/^[a-zA-Z]{3,}$/.test(authorEdit)) {
        alert("Invalid Author Name");
        return;
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(emailEdit)) {
        alert("Invalid Email");
        return;
    }

    books[index].name = nameEdit;
    books[index].price = priceEdit;
    books[index].authorDetails.author = authorEdit;
    books[index].authorDetails.email = emailEdit;

    displayTable();
}

function deleteBook(index) {
    books.splice(index, 1);
    displayTable();
}
