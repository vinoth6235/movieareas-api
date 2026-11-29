import express from 'express';

const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
    res.json({ message: "hello" });
});
app.get('/new', (req, res) => {
    res.json({ message: "new" });
});

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});