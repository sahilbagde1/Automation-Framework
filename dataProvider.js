const fs = require('fs');
const { parse } = require('csv-parse/sync');

class DataProvider {

    static getTestDataFromJson(filePath) {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        return data;
    }

    static getTestDataFromCsv(filePath) {
        const data = parse(fs.readFileSync(filePath), {
            columns: true,
            skip_empty_lines: true
        });
        return data;
    }
}

module.exports = { DataProvider };