require('dotenv').config();
require('./database/database');

const express = require('express')
const PORT = process.env.PORT
const CORS = require('cors')
const morgan = require('morgan')
const loanRouter = require('./routes/loanRouter')
const courseRouter = require('./routes/courseRouter')
const donateRouter = require('./routes/donateRouter')
const partnerRouter = require('./routes/partnerRouter')
const posInquiryRouter = require('./routes/POSInquiryRouter')
const volunteerRouter = require('./routes/volunteerRouter')
// const admin = require('./routes/admin')


const app = express();

app.use(CORS({
    origin: '*'
}))
app.use(morgan('dev'))
app.use(express.json())
app.use(loanRouter)
app.use(courseRouter)
app.use(donateRouter)
app.use(partnerRouter)
app.use(posInquiryRouter)
app.use(volunteerRouter)
// app.use(admin)

// const adminRouter = require('./routes/adminRouter');
const courseRouter = require('./routes/courseRouter');
const donateRouter = require('./routes/donateRouter');
const loanRouter = require('./routes/loanRouter');
const partnerRouter = require('./routes/partnerRouter');
const posRouter = require('./routes/POSInquiryRouter'); 
const volunteerRouter = require('./routes/volunteerRouter');
const bankRouter = require('./routes/bankRouter');

// app.use('/api/admin', adminRouter);
app.use('/api/courses', courseRouter);
app.use('/api/donate', donateRouter);
app.use('/api/loans', loanRouter);
app.use('/api/partners', partnerRouter);
app.use('/api/pos', posRouter);
app.use('/api/volunteers', volunteerRouter);
app.use('/api/banks', bankRouter);

app.listen(PORT, () => {
  console.log(`Server is running at PORT: ${PORT}`);
});