const { writeFileSync } = require('fs');
const defaultDb = require('../fixtures/default-db.json');

const resetDb = () => {
    writeFileSync('db.json', JSON.stringify(defaultDb), err => {
        if (err) console.error('Error resetting database:', err);
        else console.log('Database reset successfully!');
    });
};

resetDb();
