const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const infoRouter = require('./routes/info.routes');
const coursesRouter = require('./routes/courses.routes');

const app = express();
app.set('case sensitive routing', true);

app.use(requestId);
app.use(logger);
app.use(express.json({ type: () => true, limit: '1mb' }));

app.use('/', infoRouter);
app.use('/api/courses', coursesRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
