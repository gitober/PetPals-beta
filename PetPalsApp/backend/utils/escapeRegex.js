// Turns user input into plain text for a MongoDB $regex search.
// Without this, input like "a.*" or "(a+)+$" is read as a pattern:
// it can match other users' names or make the database search very slow.
const escapeRegex = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

module.exports = { escapeRegex };
