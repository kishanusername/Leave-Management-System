const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const leaveRoutes = require('./routes/leaves');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/leaves', leaveRoutes);

app.get('/api/ping', (req, res) => res.json({ ok: true }));

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
