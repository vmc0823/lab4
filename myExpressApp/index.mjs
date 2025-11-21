import express from 'express';
import fetch from 'node-fetch';

const planets = (await import('npm-solarsystem')).default;
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get('/', async(req, res) => {
    let apiKey = "7756a1e81f817c186cf57294e1c19b37b49c54b8f34e7c499ee0ce5cd86cd16e";
    let url = `https://api.unsplash.com/photos/random/?client_id=${apiKey}&featured=true&query=solar-system`;
    let response = await fetch(url);
    let data = await response.json();
    let randomImage = data.urls.full;
    res.render("index",{"image":randomImage})
});

app.get('/earth', (req, res) => {
    let planetEarth = planets.getEarth();
    console.log(planetEarth);
    res.render('earth', {planetEarth});
});

app.get('/mercury', (req, res) => {
    let planet = planets.getMercury();
    res.render('planet', { planet, planetName: 'Mercury' });
});

app.get('/venus', (req, res) => {
    let planet = planets.getVenus();
    res.render('planet', { planet, planetName: 'Venus' });
});

app.get('/mars', (req, res) => {
    let planet = planets.getMars();
    res.render('planet', { planet, planetName: 'Mars' });
});

app.get('/jupiter', (req, res) => {
  let planet = planets.getJupiter();
  res.render('planet', { planet, planetName: 'Jupiter' });
});

app.get('/saturn', (req, res) => {
    let planet = planets.getSaturn();
    res.render('planet', { planet, planetName: 'Saturn' });
});

app.get('/uranus', (req, res) => {
    let planet = planets.getUranus();
    res.render('planet', { planet, planetName: 'Uranus' });
});

app.get('/neptune', (req, res) => {
    let planet = planets.getNeptune();
    res.render('planet', { planet, planetName: 'Neptune' });
});

app.get('/nasa', async (req, res) => {
    let nasaUrl = "https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=2025-11-20";
    let response = await fetch(nasaUrl);
    let apodData = await response.json();

    res.render('nasa', { apod: apodData });
});

app.listen(3000, () => {
   console.log('server started');
});
