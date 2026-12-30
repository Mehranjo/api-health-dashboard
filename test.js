const assert = require('node:assert/strict');
const classify = require('./health.js');
assert.equal(classify(503, 900, 800), 'Unavailable');
assert.equal(classify(401, 200, 800), 'Rejected');
assert.equal(classify(200, 800, 800), 'Healthy');
assert.equal(classify(200, 801, 800), 'Slow');
