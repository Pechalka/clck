const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema({
    longLink: String,
    shortLink: String,
    count: Number,
});

module.exports = mongoose.model('Link', linkSchema);