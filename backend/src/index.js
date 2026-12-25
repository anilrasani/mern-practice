// Import express
const express = require("express");

const router = express.Router();

const app = express();

app.use(express.json());

app.use('/',require('./routes'));


app.listen(3000, () => {
    console.log("Backend running on http://localhost:3000");
});
