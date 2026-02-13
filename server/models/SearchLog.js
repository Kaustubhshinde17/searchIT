const mongoose = require('mongoose');

const searchLogSchema = new mongoose.Schema({
    query: {
        type: String,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    },
    clientIp: String,
    resultsFound: Boolean
});

module.exports = mongoose.model('SearchLog', searchLogSchema);
