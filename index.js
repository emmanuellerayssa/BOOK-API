const express = require('express');
//CORS (CROSS ORIGIN RESSOURCE SHARING) is is what will allowed you to specified who could use your API
const cors = require('cors');

const app = express();

//Express doesn’t automatically parse the incoming JSON.We need this line to make it possible
app.use(express.json());
app.use(cors());

const PORT = 8080;

//Let's define an array to store books
let books =  [{id:1, title:"Mr Loverman", author:"Bernardine Evaristo"},
    {id:2, title:"Diary of a Murderer", author:"Kim Young-ha"},
    {id:3, title:"The five people you meet in Heaven", author:"Mitch Albom"},
    {id:4, title:"Girls just wanna have funds", author:["Emma Due Bitz", "Camilla Falkenberg", "Anna-Sophie Hartvigsen"]},
    {id:5, title:"The loneliness of Sonia and Sunny", author:"Kiran Desai"}
];

//Let's create endpoints for CRUD operations
app.get('/', (req, res) => {
    res.send('Hello World!');
}); 
//Get all books
app.get('/books', (req, res) => {
  res.json(books);
})

//Get a book by ID
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if(!book) return res.status(404).send('Book not found');
  res.json(book);
})

//Add a new book
app.post('/books', (req, res) => {
  const book = {
    id:books.length +1,
    title: req.body.title,
    author: req.body.author
  }
  books.push(book);
/*   We need status codes because they:
  - Clearly communicate success or failure
  - Let clients respond correctly
  - Enable automation, debugging, and standards compliance */
  res.status(201).json(book);
})

//update a book by id
app.put('/books/:id', (req, res)=>{
    const book = books.find(b => b.id === parseInt(req.params.id));
    if(!book) return res.status(404).send('Book not found');

    book.title = req.body.title;
    book.author = req.body.author;
    res.json(book);
})

//Delete a book by id
app.delete('/books/:id', (req, res)=>{
    const book = books.find(b => b.id === parseInt(req.params.id));
    if(!book) return res.status(404).send('Book not found');

    const index = books.indexOf(book);
    books.splice(index, 1)
    res.json(book);
})


//Let's run the server on the chosen port
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})