const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const splunkRouter = require('./splunkRouter');


app.use(express.json());
const cors = require('cors');
app.use(cors());


app.use('/splunk-data', splunkRouter);


app.get('/', (req, res) => {
    res.send('Welcome to the backend server. It is running correctly.');
});


const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

