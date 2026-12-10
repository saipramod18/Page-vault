
// PAGEVAULT DIGITAL LIBRARY

// CHECK LOGIN

const sessionData =
    localStorage.getItem("pagevaultSession") ||
    sessionStorage.getItem("pagevaultSession");

if (!sessionData) {
    window.location.replace("login.html");
}

let currentUser;

try {
    currentUser = JSON.parse(sessionData);
} catch {
    localStorage.removeItem("pagevaultSession");
    sessionStorage.removeItem("pagevaultSession");
    window.location.replace("login.html");
}

if (!currentUser || !currentUser.id) {
    localStorage.removeItem("pagevaultSession");
    sessionStorage.removeItem("pagevaultSession");
    window.location.replace("login.html");
}

// USER PROFILE

document.getElementById("welcomeUser").textContent =
    "Hi, " + currentUser.name;

// LOGOUT

document.getElementById("logoutBtn").addEventListener("click", () => {

    localStorage.removeItem("pagevaultSession");
    sessionStorage.removeItem("pagevaultSession");

    window.location.replace("login.html");

});

// BOOK DATABASE

const books = [
    {
        id: 1,
        title: "The Art of Programming",
        author: "Robert Martin",
        category: "Technology",
        icon: "💻",
        cover: "cover-1",
        description: "Learn programming concepts and software development."
    },
    {
        id: 2,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "Science",
        icon: "🔬",
        cover: "cover-2",
        description: "Explore the mysteries of space and time."
    },
    {
        id: 3,
        title: "The Great Adventure",
        author: "James Wilson",
        category: "Fiction",
        icon: "🌍",
        cover: "cover-3",
        description: "An exciting journey through imagination."
    },
    {
        id: 4,
        title: "World History",
        author: "Michael Grant",
        category: "History",
        icon: "🏛️",
        cover: "cover-4",
        description: "Discover important events from world history."
    },
    {
        id: 5,
        title: "Learning JavaScript",
        author: "David Flanagan",
        category: "Technology",
        icon: "⚡",
        cover: "cover-5",
        description: "Understand modern JavaScript programming."
    },
    {
        id: 6,
        title: "The Science Book",
        author: "DK Publishing",
        category: "Science",
        icon: "🧪",
        cover: "cover-6",
        description: "Discover fascinating scientific discoveries."
    },
    {
        id: 7,
        title: "The Power of Learning",
        author: "John Maxwell",
        category: "Education",
        icon: "🎓",
        cover: "cover-7",
        description: "Improve your knowledge and learning skills."
    },
    {
        id: 8,
        title: "Mystery of the Night",
        author: "Alex Morgan",
        category: "Fiction",
        icon: "🌙",
        cover: "cover-8",
        description: "A mysterious story full of surprises."
    }
];

// USER-SPECIFIC STORAGE

function storageKey(type) {
    return `pagevault_${type}_${currentUser.id}`;
}

function getSaved(type) {

    try {
        const data = JSON.parse(
            localStorage.getItem(storageKey(type)) || "[]"
        );

        return Array.isArray(data) ? data : [];

    } catch {
        return [];
    }
}

let borrowedBooks = getSaved("borrowed");
let favouriteBooks = getSaved("favourites");

function saveData() {

    localStorage.setItem(
        storageKey("borrowed"),
        JSON.stringify(borrowedBooks)
    );

    localStorage.setItem(
        storageKey("favourites"),
        JSON.stringify(favouriteBooks)
    );

}

// FILTER SETTINGS

let selectedCategory = "All";

// DISPLAY BOOKS

function displayBooks(bookList) {

    const bookGrid = document.getElementById("bookGrid");

    document.getElementById("bookCount").textContent =
        `${bookList.length} books found`;

    if (bookList.length === 0) {

        bookGrid.innerHTML =
            '<p class="empty-message">No books found. Try another search!</p>';

        return;
    }

    bookGrid.innerHTML = bookList.map(book => {

        const isBorrowed = borrowedBooks.includes(book.id);
        const isFavourite = favouriteBooks.includes(book.id);

        return `
            <div class="book-card">

                <div class="book-cover ${book.cover}">
                    ${book.icon}
                </div>

                <div class="book-info">

                    <span class="book-category">
                        ${book.category}
                    </span>

                    <h3>${book.title}</h3>

                    <p>Author: ${book.author}</p>

                    <p class="description">
                        ${book.description}
                    </p>

                    <p class="availability">
                        ${isBorrowed
                            ? "● Borrowed by you"
                            : "● Available"}
                    </p>

                    <div class="book-actions">

                        <button class="borrow-btn"
                            data-action="borrow"
                            data-id="${book.id}">
                            ${isBorrowed ? "Return" : "Borrow"}
                        </button>

                        <button class="fav-btn"
                            data-action="favourite"
                            data-id="${book.id}">
                            ${isFavourite ? "❤️ Saved" : "♡ Favourite"}
                        </button>

                    </div>

                    <button class="details-btn"
                        data-action="details"
                        data-id="${book.id}">
                        View Details
                    </button>

                </div>

            </div>
        `;

    }).join("");

}

// SEARCH, CATEGORY, SORT AND AVAILABILITY

function filterBooks() {

    const searchText = document
        .getElementById("searchInput")
        .value.toLowerCase().trim();

    const sortValue = document.getElementById("sortBooks").value;

    const availability =
        document.getElementById("availabilityFilter").value;

    let filteredBooks = books.filter(book => {

        const matchesSearch =
            book.title.toLowerCase().includes(searchText) ||
            book.author.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            book.category === selectedCategory;

        const matchesAvailability =
            availability === "all" ||
            (availability === "available" &&
                !borrowedBooks.includes(book.id)) ||
            (availability === "borrowed" &&
                borrowedBooks.includes(book.id));

        return matchesSearch &&
            matchesCategory &&
            matchesAvailability;

    });

    if (sortValue === "az") {
        filteredBooks.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    }

    if (sortValue === "za") {
        filteredBooks.sort((a, b) =>
            b.title.localeCompare(a.title)
        );
    }

    displayBooks(filteredBooks);

}

// CATEGORY BUTTONS

document.querySelectorAll(".category").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".category").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterBooks();

    });

});

// SEARCH AND FILTER EVENTS

document.getElementById("searchInput")
    .addEventListener("input", filterBooks);

document.getElementById("sortBooks")
    .addEventListener("change", filterBooks);

document.getElementById("availabilityFilter")
    .addEventListener("change", filterBooks);

// UPDATE STATISTICS

function updateStats() {

    document.getElementById("totalBooks").textContent =
        books.length;

    document.getElementById("borrowedCount").textContent =
        borrowedBooks.length;

    document.getElementById("favouriteCount").textContent =
        favouriteBooks.length;

}

// BORROW AND FAVOURITE ACTIONS

document.getElementById("bookGrid")
    .addEventListener("click", function(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const id = Number(button.dataset.id);

        const action = button.dataset.action;

        const book = books.find(item => item.id === id);

        if (!book) return;

        if (action === "borrow") {

            if (borrowedBooks.includes(id)) {

                borrowedBooks = borrowedBooks.filter(
                    bookId => bookId !== id
                );

                alert("Book returned successfully!");

            } else {

                if (borrowedBooks.length >= 3) {

                    alert("You can borrow a maximum of 3 books.");

                    return;
                }

                borrowedBooks.push(id);

                alert("Book borrowed successfully!");

            }

        }

        if (action === "favourite") {

            if (favouriteBooks.includes(id)) {

                favouriteBooks = favouriteBooks.filter(
                    bookId => bookId !== id
                );

                alert("Removed from favourites!");

            } else {

                favouriteBooks.push(id);

                alert("Added to favourites!");

            }

        }

        if (action === "details") {

            showBookDetails(book);

            return;

        }

        saveData();

        filterBooks();

        displayBorrowedBooks();

        displayFavouriteBooks();

        updateStats();

    });

// BOOK DETAILS POPUP

function showBookDetails(book) {

    const modal = document.getElementById("bookModal");

    const details = document.getElementById("modalDetails");

    const isBorrowed = borrowedBooks.includes(book.id);

    details.innerHTML = `

        <div class="modal-cover ${book.cover}">
            ${book.icon}
        </div>

        <span class="book-category">${book.category}</span>

        <h2>${book.title}</h2>

        <p><strong>Author:</strong> ${book.author}</p>

        <p>${book.description}</p>

        <p class="availability">
            ${isBorrowed ? "Borrowed by you" : "Available"}
        </p>

        <button class="borrow-btn modal-borrow"
            data-action="borrow"
            data-id="${book.id}">
            ${isBorrowed ? "Return Book" : "Borrow Book"}
        </button>

    `;

    modal.classList.add("show");

}

// CLOSE MODAL

function closeModal() {
    document.getElementById("bookModal").classList.remove("show");
}

document.getElementById("closeModal")
    .addEventListener("click", closeModal);

document.getElementById("bookModal")
    .addEventListener("click", event => {

        if (event.target.id === "bookModal") {
            closeModal();
        }

        const button = event.target.closest(
            'button[data-action="borrow"]'
        );

        if (button) {
            const id = Number(button.dataset.id);
            closeModal();

            document.querySelector(
                `#bookGrid button[data-action="borrow"][data-id="${id}"]`
            )?.click();
        }

    });

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
});

// DISPLAY BORROWED BOOKS

function displayBorrowedBooks() {

    const list = document.getElementById("borrowedList");

    if (borrowedBooks.length === 0) {

        list.innerHTML = "<p>No books borrowed yet.</p>";

        return;
    }

    list.innerHTML = borrowedBooks.map(id => {

        const book = books.find(item => item.id === id);

        if (!book) return "";

        return `
            <div class="borrowed-item">

                <span>📖 ${book.title}</span>

                <button data-return="${book.id}">
                    Return
                </button>

            </div>
        `;

    }).join("");

}

// RETURN BOOK FROM MY BOOKS

document.getElementById("borrowedList")
    .addEventListener("click", event => {

        const button = event.target.closest("[data-return]");

        if (!button) return;

        const id = Number(button.dataset.return);

        borrowedBooks = borrowedBooks.filter(
            bookId => bookId !== id
        );

        saveData();
        filterBooks();
        displayBorrowedBooks();
        updateStats();

        alert("Book returned successfully!");

    });

// DISPLAY FAVOURITES

function displayFavouriteBooks() {

    const list = document.getElementById("favouriteList");

    if (favouriteBooks.length === 0) {

        list.innerHTML = "<p>No favourite books yet.</p>";

        return;
    }

    list.innerHTML = favouriteBooks.map(id => {

        const book = books.find(item => item.id === id);

        if (!book) return "";

        return `
            <div class="borrowed-item">

                <span>❤️ ${book.title}</span>

                <button data-remove="${book.id}">
                    Remove
                </button>

            </div>
        `;

    }).join("");

}

// REMOVE FAVOURITE

document.getElementById("favouriteList")
    .addEventListener("click", event => {

        const button = event.target.closest("[data-remove]");

        if (!button) return;

        const id = Number(button.dataset.remove);

        favouriteBooks = favouriteBooks.filter(
            bookId => bookId !== id
        );

        saveData();
        filterBooks();
        displayFavouriteBooks();
        updateStats();

        alert("Removed from favourites!");

    });

// DARK MODE

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("pagevaultTheme") === "dark") {

    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";

}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem(
        "pagevaultTheme",
        isDark ? "dark" : "light"
    );

});

// INITIALIZE

displayBooks(books);
displayBorrowedBooks();
displayFavouriteBooks();
updateStats();