import { NextResponse } from 'next/server';
import { getSheetsData, appendSheetsData } from '@/lib/google-sheets';

const SPREADSHEET_ID = '12qHLYRhORCmYtZqeEgzM1hIRDKI9qO_-aivlFZlse3w';
const SHEET_NAME = 'マスタリスト';

// 会社名から法人格を除去して純粋な社名のみにする関数
function cleanCompanyName(name: string): string {
    if (!name) return '';
    // 法人格や特殊記号、空白を除去
    return name
        .replace(/[(（]株[）)]|[(（]有[）)]|[(（]合[）)]/g, '')
        .replace(/株式会社|有限会社|合同会社|一般社団法人|特定非営利活動法人/g, '')
        .replace(/[㈱㈲㈴㈵㈶㈼]/g, '')
        .replace(/\s+/g, '') // 全ての空白を除去
        .trim();
}

export async function GET() {
    try {
        // 2行目（見出し直下）からデータを読み取るに変更
        const range = `${SHEET_NAME}!A2:L`;
        const rows = await getSheetsData(SPREADSHEET_ID, range);

        if (!rows || rows.length === 0) {
            return NextResponse.json([]);
        }

        const partners = rows.map((row, index) => ({
            id: row[0] || index + 2, // A列: 連番
            timestamp: row[11] || '', // L列: 登録日時
            distributionStatus: row[2] || '未',
            availability: row[3] || '可',
            type: row[4] || '両方',
            email: row[5] || '',
            companyName: row[6] || '',
            personInCharge: row[7] || '',    // H列: 担当者
            exchangeDestination: row[8] || '', // I列: 交流先
            meeting: row[9] || '',            // J列: 打合わせ
            notes: row[10] || '',             // K列: 備考
        }));

        return NextResponse.json(partners);
    } catch (error: any) {
        console.error('Error fetching partners:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        const newCompanyName = data.companyName || '';
        const cleanedNewName = cleanCompanyName(newCompanyName);

        if (!cleanedNewName) {
            return NextResponse.json({ error: '会社名を入力してください。' }, { status: 400 });
        }

        // 全データを取得して重複チェック
        const allData = await getSheetsData(SPREADSHEET_ID, `${SHEET_NAME}!A2:G`);

        if (allData && allData.length > 0) {
            const isDuplicate = allData.some(row => {
                const existingName = row[6] || ''; // G列: 会社名
                return cleanCompanyName(existingName) === cleanedNewName;
            });

            if (isDuplicate) {
                return NextResponse.json({
                    error: `「${newCompanyName}」は、社名本体（${cleanedNewName}）が既に登録されています。`
                }, { status: 400 });
            }
        }

        // 最新のデータから最新のIDを取得する
        const currentData = await getSheetsData(SPREADSHEET_ID, `${SHEET_NAME}!A2:A`);
        let nextId = 1;
        if (currentData && currentData.length > 0) {
            const ids = currentData.map(row => parseInt(row[0])).filter(id => !isNaN(id));
            if (ids.length > 0) {
                nextId = Math.max(...ids) + 1;
            }
        }

        // 現在の日時（JST）
        const timestamp = new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' });

        // スプレッドシートの列順序に合わせて配列を作成
        // A: ID(連番), B: (空), C: 配信ステータス, D: 対応可否, E: 案件/要員, F: アドレス, G: 会社名, H: 担当者, I: 交流先, J: 打合わせ, K: 備考, L: タイムスタンプ
        const newRow = [
            nextId,    // A: ID
            '',        // B
            '未',      // C
            data.availability || '可', // D
            data.type || '両方', // E
            data.email || '', // F
            newCompanyName, // G
            data.personInCharge || '', // H
            data.exchangeDestination || '', // I
            data.meeting || '',   // J: 打合わせ
            data.notes || '', // K: 備考
            timestamp, // L: 登録日時
        ];

        // 2行目に「挿入」して書き込む（降順）
        await import('@/lib/google-sheets').then(lib => lib.insertSheetsDataAtTop(SPREADSHEET_ID, `${SHEET_NAME}!A2:L`, [newRow]));

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error('Error adding partner:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
