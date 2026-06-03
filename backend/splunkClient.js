const axios = require('axios');
const https = require('https');
require('dotenv').config();

const splunkInstance = axios.create({
    baseURL: process.env.SPLUNK_API_URL,
    auth: {
        username: process.env.SPLUNK_USERNAME,
        password: process.env.SPLUNK_PASSWORD
    },
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
    },
    httpsAgent: new https.Agent({
        rejectUnauthorized: false
    })
});
async function sendQuery(splQuery) {
    const params = new URLSearchParams();
    params.append('search', `search ${splQuery}`);
    params.append('output_mode', 'json');

    try {
        const jobResponse = await splunkInstance.post('/services/search/jobs', params.toString());
        const sid = jobResponse.data.sid;


        let isDone = false;
        while (!isDone) {
            const jobStatusResponse = await splunkInstance.get(`/services/search/jobs/${sid}`, {
                params: { output_mode: 'json' }
            });
            isDone = jobStatusResponse.data.entry[0].content.isDone;

            if (!isDone) {
                await new Promise(resolve => setTimeout(resolve, 2000)); // Wait before polling again
            }
        }


        const resultsResponse = await splunkInstance.get(`/services/search/jobs/${sid}/results`, {
            params: { output_mode: 'json' }
        });
        return resultsResponse.data.results;
    } catch (error) {
        console.error('Error in sending query to Splunk:', error);
        throw error;
    }
}

module.exports = {
    sendQuery
};
