require('dotenv').config();
require('./database/database');

const express = require('express');
const PORT = process.env.PORT || 3000
const app = express();

const adminRouter = require('./routes/adminRouter');
const courseRouter = require('./routes/courseRouter');
const donateRouter = require('./routes/donateRouter');
const loanRouter = require('./routes/loanRouter');
const partnerRouter = require('./routes/partnerRouter');
const posRouter = require('./routes/POSInquiryRouter');
const volunteerRouter = require('./routes/volunteerRouter');

app.use(express.json());

app.use('/api/admin', adminRouter);
app.use('/api/courses', courseRouter);
app.use('/api/donate', donateRouter);
app.use('/api/loans', loanRouter);
app.use('/api/partners', partnerRouter);
app.use('/api/pos', posRouter);
app.use('/api/volunteers', volunteerRouter);

app.listen(PORT, () => {
  console.log(`Server is running at PORT: ${PORT}`);
});