import { google } from 'googleapis';

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

// Service Account JSONを環境変数から取得
const getAuth = () => {
    const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON || '{}');
    // 環境変数経由だと改行文字がエスケープされることがあるため、正規化する
    if (credentials.private_key) {
        credentials.private_key = credentials.private_key.replace(/\\n/g, '\n');
    }
    return new google.auth.GoogleAuth({
        credentials,
        scopes: SCOPES,
    });
};

export const getSheetsData = async (spreadsheetId: string, range: string) => {
    const auth = getAuth();
    const sheets = google.sheets({ version: 'v4', auth });
    const response = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range,
    });
    return response.data.values;
};

export const appendSheetsData = async (spreadsheetId: string, range: string, values: any[][]) => {
    const auth = getAuth();
    const sheets = google.sheets({ version: 'v4', auth });
    const response = await sheets.spreadsheets.values.append({
        spreadsheetId,
        range,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
            values,
        },
    });
    return response.data;
};

// 指定した行（2行目など）に新しい行を挿入してデータを書き込む
export const insertSheetsDataAtTop = async (spreadsheetId: string, range: string, values: any[][]) => {
    const auth = getAuth();
    const sheets = google.sheets({ version: 'v4', auth });

    // 1. 新しい行を挿入（2行目に挿入）
    await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        requestBody: {
            requests: [
                {
                    insertDimension: {
                        range: {
                            sheetId: 629380065, // 「マスタリスト」のGID
                            dimension: 'ROWS',
                            startIndex: 1, // 0-indexed なので 1 = 2行目
                            endIndex: 2,
                        },
                        inheritFromBefore: false,
                    },
                },
            ],
        },
    });

    // 2. 挿入した行にデータを書き込む
    const response = await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: 'マスタリスト!A2',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
            values,
        },
    });
    return response.data;
};
