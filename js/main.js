const body = document.querySelector("body");
const container = document.createElement("section");
container.classList.add("container");
body.appendChild(container);

const myLibary = [];
let formData;

const newBookButton = document.createElement("button");
newBookButton.classList.add("newBookBtn");
newBookButton.textContent = "Add a new book";

const header = document.createElement("div");
header.classList.add("header");
header.append(newBookButton);
container.append(header);

const cardContainer = document.createElement("div");
cardContainer.classList.add("cardContainer");
container.append(cardContainer);

const cancelBtn = document.createElement("a");
cancelBtn.classList.add("cancelBtn");

newBookButton.addEventListener("click", function () {
  const bookFormContainer = document.createElement("div");
  bookFormContainer.classList.add("newBook_form");
  const form = document.createElement("form");
  form.classList.add("form");
  const darkBg = document.createElement("div");
  darkBg.classList.add("darkBg");

  //function to create input elements
  const form_element_input = function (name, type, value = "") {
    const form_element = document.createElement("div");
    form_element.classList.add(name);

    let newLabel = document.createElement("label");
    newLabel.htmlFor = name;
    newLabel.textContent = name.replace(/([A-Z])/g, " $1").toLowerCase();

    let newInput = document.createElement("input");
    newInput.type = type;
    newInput.name = name;
    newInput.id = name;
    newInput.value = value;
    newInput.required = true;

    form_element.append(newLabel, newInput);
    return form_element;
  };

  form.append(
    form_element_input("name", "text"),
    form_element_input("author", "text"),
    form_element_input("pages", "text"),
    form_element_input("publicationDate", "date"),
    form_element_input("bookRead", "checkbox"),
    form_element_input("submit", "submit", "submit")
  );

  bookFormContainer.append(form, cancelBtn);
  container.append(darkBg, bookFormContainer);

  // Removing label elements with the
  const classEl = document.querySelector(".form");
  const submitBtn = classEl.querySelector(".submit");
  submitBtn.firstChild.remove();

  // Changing text bookRead
  const bookRead = document.querySelector(".bookRead");
  const bookRead_label = bookRead.firstChild;
  bookRead_label.textContent = "Read this book";

  // Cancel btn
  cancelBtn.addEventListener("click", function () {
    bookFormContainer.remove();
    darkBg.remove();
  });

  //form submit code
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    formData = new FormData(form);
    const obj = Object.fromEntries(formData);
    obj.bookRead = form.bookRead.checked;
    if (obj.publicationDate) {
      obj.publicationDate = new Date(obj.publicationDate).toLocaleDateString();
    }
    myLibary.push(obj);
    createBookElement(obj);
    bookFormContainer.remove();
    darkBg.remove();
  });
});

const createBookElement = function (newBook) {
  //card container
  const bookCard = document.createElement("div");
  bookCard.classList.add("book");
  //Name
  const bookName = document.createElement("h2");
  bookName.classList.add("book_name");
  bookName.textContent = newBook.name;
  //Author
  const bookAuthor = document.createElement("h3");
  bookAuthor.classList.add("book_author");
  bookAuthor.textContent = newBook.author;
  //Publication Date
  const publicationDate = document.createElement("p");
  publicationDate.classList.add("book_publicationDate");
  publicationDate.textContent = newBook.publicationDate;
  //Pages
  const pages = document.createElement("p");
  pages.classList.add("book_pages");
  pages.textContent = `pages: ${newBook.pages}`;
  //ID
  const id = document.createElement("p");
  id.classList.add("book_id");
  id.textContent = crypto.randomUUID();
  //BookReadLabel
  const bookReadLabel = document.createElement("label");
  bookReadLabel.htmlFor = "bookRead";
  bookReadLabel.textContent = "Read this book";
  //BookRead
  const bookRead = document.createElement("input");
  bookRead.name = "bookRead";
  bookRead.classList.add("book_bookRead");
  bookRead.type = "checkbox";
  newBook.bookRead ? (bookRead.checked = true) : (bookRead.checked = false);
  // Delete Button
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("book_deleteBtn");
  deleteBtn.addEventListener("click", function (e) {
    const currentBook = e.target.closest(".book");
    currentBook.remove();
  });
  //Div for Delete and If read
  const readDelete = document.createElement("div");
  readDelete.classList.add("book_readDelete");
  readDelete.append(bookReadLabel, bookRead, deleteBtn);

  //Appending content to card
  bookCard.append(bookName, bookAuthor, publicationDate, pages, id, readDelete);
  //Appending content to body (for now)
  cardContainer.append(bookCard);
  container.append(cardContainer);
};

// temporary push of 2 book to see cards
// const theHobbit = {
//   name: "The Hobbit, or There and Back Again",
//   author: "J.R.R. Tolkien",
//   publicationDate: new Date(1937, 8, 21).toLocaleDateString(),
//   pages: 310,
//   bookRead: true,
//   id: crypto.randomUUID(),
// };

// const liesOfLockeLomora = {
//   name: "The Lies of Locke Lamora",
//   author: "Scott Lynch",
//   publicationDate: new Date(2006, 5, 27).toLocaleDateString(),
//   pages: 499,
//   bookRead: true,
//   id: crypto.randomUUID(),
// };

// myLibary.push(theHobbit);
// myLibary.push(liesOfLockeLomora);

// myLibary.forEach(function (book) {
//   return createBookElement(book);
// });
