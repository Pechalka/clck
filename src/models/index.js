const mongoose = require('mongoose');
mongoose.set('useFindAndModify', false);

const MONGOOSE_DB_LINK = process.env.MONGOOSE_DB_LINK || 'mongodb://127.0.0.1:27017/clck';

console.log('MONGOOSE_DB_LINK ', MONGOOSE_DB_LINK);

mongoose.connect(MONGOOSE_DB_LINK, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

const Link = require('./Link');

module.exports = {
    Link
};