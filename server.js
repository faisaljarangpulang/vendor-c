const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

const dataresto = [{
        " id ": 501,
        " details ": {
            " name ": " Nasi Goreng ",
            " category ": " Food "

        },
        " pricing ": {
            " base_price ": 25000,
            " tax ": 2000

        },
        " stock ": 50

    },
    {
        " id ": 502,
        " details ": {
            " name ": " Nasi Tempong ",
            " category ": " Food "

        },
        " pricing ": {
            " base_price ": 15000,
            " tax ": 2000

        },
        " stock ": 50

    }, {
        " id ": 503,
        " details ": {
            " name ": " Nasi lalapan ",
            " category ": " Food "

        },
        " pricing ": {
            " base_price ": 20000,
            " tax ": 2000

        },
        " stock ": 50

    },

];

app.get('/', (req, res) => {
    res.send('Selamat Datang di Warung!, untuk melihat data bisa /api/resto');
});

app.get('/api/resto', (req, res) => {
    res.json(dataresto);
});

const port = process.env.port || 3000;
app.listen(port, () => {
    console.log(`Server jalan di http://localhost:${port}`);
});

module.exports = app;