const express = require('express');

const app = express();

const PORT = 3000;

app.use(express.json());


app.get('/', (req, res) => {
    res.json({
        messaggio: "API Anagrafiche funzionante!"
    });
});


app.listen(PORT, () => {
    console.log(`Server avviato sulla porta ${PORT}`);
});