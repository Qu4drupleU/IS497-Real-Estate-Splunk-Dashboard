const express = require('express');
const router = express.Router();
const splunkClient = require('./splunkClient');
const authenticate = require('./authMiddleware');


router.get('/query', authenticate, async (req, res) => {
    const { query } = req.query;

    if (!query) {
        return res.status(400).send('Query parameter is required');
    }

    try {
        const results = await splunkClient.sendQuery(query);
        res.json(results);
    } catch (error) {
        console.error('Error querying Splunk:', error);
        res.status(500).json({ message: 'Failed to query Splunk', error: error.message });
    }
});

module.exports = router;
