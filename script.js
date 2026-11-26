
// STEP 1: Load Books

let books = JSON.parse(localStorage.getItem("books"));

if (books == null) {

    books = [
        {
            title: "The Alchemist",
            author: "Paulo Coelho",
            image: "https://covers.openlibrary.org/b/title/The%20Alchemist-M.jpg"
        },
        {
            title: "Harry Potter",
            author: "J.K. Rowling",
            image: "https://covers.openlibrary.org/b/title/Harry%20Potter-M.jpg"
        },
        {
            title: "Wings of Fire",
            author: "A.P.J. Abdul Kalam",
            image: "https://covers.openlibrary.org/b/title/Wings%20of%20Fire-M.jpg"
        }
    ];

    localStorage.setItem("books", JSON.stringify(books));
}


// STEP 2: Load Requests

let requests = JSON.parse(localStorage.getItem("requests"));

if (requests == null) {
    requests = [];
}


// STEP 3: Display Books

function displayBooks() {

    let bookList = document.getElementById("book-list");

    bookList.innerHTML = "";

    for (let i = 0; i < books.length; i++) {

        bookList.innerHTML +=
            "<div class='book-card'>" +
            "<img src='" + books[i].image + "'>" +
            "<h3>" + books[i].title + "</h3>" +
            "<p>Author: " + books[i].author + "</p>" +
            "<p class='available'>Available</p>" +
            "<button onclick='requestBook(" + i + ")'>Request Book</button>" +
            "</div>";
    }
}


// STEP 4: Add Book

function addBook() {

    let title = document.getElementById("book-title").value;
    let author = document.getElementById("book-author").value;

    if (title == "" || author == "") {
        alert("Please enter all details!");
        return;
    }

    let user = JSON.parse(localStorage.getItem("loggedInUser"));

    if (user == null) {
        alert("Please login first!");
        return;
    }

    let newBook = {
        id: Date.now(),
        title: title,
        author: author,
        image: "https://placehold.co/200x250?text=New+Book",
        ownerEmail: user.email
    };

    books.push(newBook);

    localStorage.setItem("books", JSON.stringify(books));

    displayBooks();
    displayMyBooks();

    document.getElementById("book-title").value = "";
    document.getElementById("book-author").value = "";

    alert("Book added successfully!");
}


// STEP 5: Display My Books

function displayMyBooks() {

    let myBookList = document.getElementById("my-book-list");

    let user = JSON.parse(localStorage.getItem("loggedInUser"));

    myBookList.innerHTML = "";

    if (user == null) {
        myBookList.innerHTML = "Please login first!";
        return;
    }

    let count = 0;

    for (let i = 0; i < books.length; i++) {

        if (books[i].ownerEmail == user.email) {

            myBookList.innerHTML +=
                "<div class='book-card'>" +
                "<img src='" + books[i].image + "'>" +
                "<h3>" + books[i].title + "</h3>" +
                "<p>Author: " + books[i].author + "</p>" +
                "<button onclick='deleteBook(" + books[i].id + ")'>Delete Book</button>" +
                "</div>";

            count++;
        }
    }

    if (count == 0) {
        myBookList.innerHTML = "You have not added any books yet!";
    }
}


// STEP 6: Delete Book

function deleteBook(id) {

    let answer = confirm("Are you sure you want to delete this book?");

    if (answer == false) {
        return;
    }

    let user = JSON.parse(localStorage.getItem("loggedInUser"));

    for (let i = 0; i < books.length; i++) {

        if (books[i].id == id && books[i].ownerEmail == user.email) {

            books.splice(i, 1);

            localStorage.setItem("books", JSON.stringify(books));

            displayBooks();
            displayMyBooks();

            alert("Book deleted successfully!");

            return;
        }
    }

    alert("Book not found!");
}


// STEP 7: Request Book

function requestBook(index) {

    let newRequest = {
        title: books[index].title,
        author: books[index].author,
        status: "Pending"
    };

    requests.push(newRequest);

    localStorage.setItem("requests", JSON.stringify(requests));

    displayRequests();

    alert("Book requested successfully!");
}


// STEP 8: Display Requests

function displayRequests() {

    let requestList = document.getElementById("request-list");

    requestList.innerHTML = "";

    if (requests.length == 0) {
        requestList.innerHTML = "No requests yet!";
        return;
    }

    for (let i = 0; i < requests.length; i++) {

        requestList.innerHTML +=
            "<div class='book-card'>" +
            "<h3>" + requests[i].title + "</h3>" +
            "<p>Author: " + requests[i].author + "</p>" +
            "<p>Status: " + requests[i].status + "</p>" +
            "<button onclick='changeStatus(" + i + ", \"Accepted\")'>Accept</button>" +
            "<button onclick='changeStatus(" + i + ", \"Completed\")'>Complete</button>" +
            "</div>";
    }
}


// STEP 9: Change Request Status

function changeStatus(index, status) {

    requests[index].status = status;

    localStorage.setItem("requests", JSON.stringify(requests));

    displayRequests();

    alert("Status updated successfully!");
}


// STEP 10: Search Books

function searchBooks() {

    let search = document.getElementById("search").value.toLowerCase();

    let bookList = document.getElementById("book-list");

    bookList.innerHTML = "";

    for (let i = 0; i < books.length; i++) {

        let title = books[i].title.toLowerCase();
        let author = books[i].author.toLowerCase();

        if (title.includes(search) || author.includes(search)) {

            bookList.innerHTML +=
                "<div class='book-card'>" +
                "<img src='" + books[i].image + "'>" +
                "<h3>" + books[i].title + "</h3>" +
                "<p>Author: " + books[i].author + "</p>" +
                "<button onclick='requestBook(" + i + ")'>Request Book</button>" +
                "</div>";
        }
    }
}


// STEP 11: Display Logged-in User

let user = JSON.parse(localStorage.getItem("loggedInUser"));

if (user != null) {

    document.getElementById("user-name").innerHTML =
        "Welcome, " + user.name;
}


// STEP 12: Logout

function logout() {

    localStorage.removeItem("loggedInUser");

    alert("Logged out successfully!");

    window.location.href = "login.html";
}


// STEP 13: Display Everything

displayBooks();
displayMyBooks();
displayRequests();
