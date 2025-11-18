
const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(process.cwd(), '.env') });

const express = require('express');
const app = express();
const http = require('http');
const bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'))

const PORT = process.env.PORT || 3001;

const server = http.createServer(app);

const {
    getLink,
    updateStatistic,
    getAllLinks,
    addLink,
    appStart,
} = require('./service');

app.get('/api/get/:id', async (req, res) => {
    const shortLink = req.params.id;
    const longUrl = await getLink(shortLink);

    if (longUrl) {
        updateStatistic(shortLink);
        res.redirect(302, longUrl);
    } else {
        res.status(404).send('Ссылка не найдена');
    }
})

app.get('/api/links', async (req, res) => {
    const linksItems = await getAllLinks();

    res.json(linksItems);
})

app.post('/api/addLink', async (req, res) => {
    const { link } = req.body;

    await addLink(link);

    res.json(link)
})

appStart().then(() => {
    server.listen(PORT, () => {
        console.log('Server started on port: ' + PORT);
    });
})




