const express = require('express');
const app = express();
const methodOverride = require('method-override');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const port = 3000;

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.json());        

app.use(express.static(path.join(__dirname, 'public')));

app.listen(port);

let posts = {};

app.get('/', (req, res) => {
    res.send(`<h1 style = "color : red"> Quora </h1>`);
})

app.get('/posts', (req, res) => {
    res.render('index', {posts});
})

app.post('/posts', (req, res) => {
    let newPost = req.body;
    const postId = uuidv4();
    posts[postId] = newPost;
    posts[postId].id = postId;
    res.redirect('/posts');
})

app.patch('/posts', (req, res) => {
    let { id } = req.query;
    let { content } = req.body;
    posts[id].content = content;
    res.redirect('/posts');
})

app.delete('/posts', (req, res) => {
    let {id} = req.query;
    delete posts[id];
    res.redirect('/posts');
})

app.get('/posts/new', (req, res) => {
    res.render('new');
})

app.get('/posts/:id/edit', (req, res) => {
    let { id } = req.params;
    let post = posts[id];
    res.render('edit.ejs', { post });
})

app.get('/posts/:id', (req, res) => {
    let { id } = req.params;
    let post = posts[id];
    res.render('show.ejs', { post });
})