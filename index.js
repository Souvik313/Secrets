import express from 'express';
import axios from 'axios';
import bodyParser from 'body-parser';

const app = express();
const PORT = 3000;
const API_URL = "https://secrets-api.appbrewery.com";

app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static("public"));

app.get("/", async (req, res) => {
    try{
        const response = await axios.get(API_URL + "/random");
        const result = response.data;
        res.render("index.ejs", {secret: result.secret, user: result.username});
    }catch(error){
        res.render("index.ejs", {secret: "Error fetching secret", user: ""});
    }
})

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
})