const express = require('express');
const app = express();
const port = 3000;
const path = require('path');
const { v4: uuidv4 } = require('uuid'); 

const methodOverride = require('method-override');
app.use(methodOverride('_method'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

let posts = [
    {
        id: uuidv4(),
        username: "Arshad",
        content: "I love coding :) It's amazing how a few lines of code can create something powerful and useful! Recently, I started exploring backend frameworks like Express.js, and I’m blown away by how easily you can build full-fledged web applications. Debugging can be tough sometimes, but the satisfaction of seeing my app run flawlessly makes it all worth it. 💻🔥"
    },
    {
        id: uuidv4(),
        username: "Arun",
        content: "I love eating :) Trying out new cuisines and street foods makes every weekend special! Last weekend, I explored a small food street where they served fusion tacos and loaded fries — absolutely delicious! 🍔🍟 I also enjoy experimenting in my own kitchen; cooking is like art where flavors replace colors. My goal this month is to master homemade ramen!"
    },
    {
        id: uuidv4(),
        username: "Priya",
        content: "Just finished reading an amazing book on mindfulness 📚 Feeling calm and focused for the week ahead! The author beautifully explained how slowing down and observing your thoughts can completely transform your perspective on life. Every morning, I now spend 15 minutes meditating before work, and it has already improved my concentration. 🌸"
    },
    {
        id: uuidv4(),
        username: "Ravi",
        content: "Started learning Node.js today! Backend development is way more interesting than I expected 😍 I built my first small API that sends JSON data to the browser. It’s mind-blowing to see how servers, routes, and databases all connect together. Next, I’m planning to integrate MongoDB and make a simple CRUD app. Onwards and upwards! 🚀"
    },
    {
        id: uuidv4(),
        username: "Sneha",
        content: "Had a productive day designing UI layouts 🎨 Can’t wait to bring them to life using HTML and CSS! I’ve been focusing on creating accessible and responsive designs that adapt beautifully across devices. I also started learning about design systems and color psychology — it’s fascinating how colors can evoke emotions. Next up: a portfolio redesign!"
    },
    {
        id: uuidv4(),
        username: "Vikram",
        content: "Morning runs are the best way to clear my head 🏃‍♂️ Fresh air and good music make it perfect. I usually run around 5km every day and listen to podcasts about tech, self-improvement, or entrepreneurship. It’s my way to stay fit both mentally and physically. I’ve also started tracking my pace and progress through a fitness app. Every run feels like progress!"
    },
    {
        id: uuidv4(),
        username: "Aisha",
        content: "Just deployed my first full-stack app 🚀 Feels great to see it live after all that debugging! It’s a simple task manager built with Node.js, Express, and MongoDB. I learned how to handle user authentication and protect routes using middleware. There were so many challenges — from fixing CORS errors to understanding async operations — but seeing it finally work is pure joy. 💪✨"
    }
];


app.get("/", (req, res) => {
    res.redirect("/posts");
});

app.get("/posts", (req, res) => {
        res.render("index", { posts });
});

app.get("/posts/new", (req, res) => {
        res.render("new");
})

app.post("/posts", (req, res) => {
        req.body.id = uuidv4();
        posts.push(req.body);
        res.redirect("/posts");
})

app.get("/posts/:id", (req, res) => {
        let { id } = req.params;
        let post = posts.find((p) => (p.id === id));
        res.render("show", { post });
})

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => p.id === id);
    let newContent = req.body.content;
    post.content = newContent;
    res.redirect("/posts");
});

app.delete("/posts/:id", (req, res) => {
        let { id } = req.params;
        posts = posts.filter((p) => {
            return p.id !== id;
        });
        res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
        let { id } = req.params;
        let post = posts.find((p) => {
            return p.id === id;
        });
        res.render("edit", { post });
});

app.use((req, res) => {
      res.send("Page not found!");
});

app.listen(port, () => {
    console.log(`The app is listening at port ${port}`);
});