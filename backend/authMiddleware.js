function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ message: 'Access Denied: No credentials provided' });
    }

    const base64Credentials = authHeader.split(' ')[1];
    const credentials = Buffer.from(base64Credentials, 'base64').toString('ascii');
    const [username, password] = credentials.split(':');


    if (username === process.env.AUTH_USERNAME && password === process.env.AUTH_PASSWORD) {
        next(); // Authentication successful
    } else {
        res.status(403).json({ message: 'Access Denied: Incorrect credentials' });
    }
}

module.exports = authenticate;
