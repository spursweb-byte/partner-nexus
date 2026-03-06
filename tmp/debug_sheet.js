const { google } = require('googleapis');
const fs = require('fs');

async function test() {
    const auth = new google.auth.GoogleAuth({
        keyFile: 'c:/Users/kawai/OneDrive/デスクトップ/partner-nexus-febd63d5b0aa.json',
        scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const spreadsheetId = '12qHLYRhORCmYtZqeEgzM1hIRDKI9qO_-aivlFZlse3w';
    const range = 'マスタリスト!A1:L20';

    try {
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId,
            range,
        });
        console.log(JSON.stringify(response.data.values, null, 2));
    } catch (err) {
        console.error('The API returned an error: ' + err);
    }
}

test();
