// The list of books on the shelf, in the order they appear.
//
// To add a book:
//   1. Put its HTML file in the "books" folder.
//   2. Copy one of the entries below, from { to }, and change the words.
//      Keep the comma after each entry.
//
// id     a short name with no spaces; it becomes the link, such as .../#gravity
// title  the name on the cover
// about  a few words under the title
// file   the book's HTML file
// cover  a square picture (optional; without one, the cover is plain colour)
// color  the cover's background colour
// text   the colour of the words on it

window.BOOKS = [
  {
    id: "gravity",
    title: "Which Way Is Down?",
    about: "A book about gravity",
    file: "books/gravity.html",
    cover: "covers/gravity.jpg",
    color: "#ffb3a4",
    text: "#3a1524"
  },
  {
    id: "friction",
    title: "The Piano That Wouldn't Budge",
    about: "A story about friction",
    file: "books/friction.html",
    cover: "covers/friction.jpg",
    color: "#ffc94d",
    text: "#2a1f45"
  },
  {
    id: "airplanes",
    title: "How airplanes fly",
    about: "With Olive the penguin",
    file: "books/airplanes.html",
    cover: "covers/airplanes.jpg",
    color: "#17264a",
    text: "#ffffff"
  },
  {
    id: "poetry",
    title: "The Road Not Taken",
    about: "How to explore a poem",
    file: "books/poetry.html",
    cover: "covers/poetry.jpg",
    color: "#2d1e49",
    text: "#ffffff"
  },
  {
    id: "second-world-war",
    title: "When the lights went out",
    about: "The Second World War",
    file: "books/second-world-war.html",
    cover: "covers/second-world-war.jpg",
    color: "#f7d56b",
    text: "#17211f"
  },
];
