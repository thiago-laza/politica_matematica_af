import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

const files = ['6ano.csv', '7ano.csv', '8ano.csv', '9ano.csv'];

files.forEach(file => {
  const filePath = path.join('..', file);
  const csvContent = fs.readFileSync(filePath, 'utf-8');
  
  const records = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
    relax_column_count: false,
    relax_quotes: true,
    delimiter: ',',
    quote: '"',
    escape: '"',
    ltrim: true,
    rtrim: true,
  });

  const modifiedRecords = records.map(record => ({
    ...record,
    'CÓD. HABILIDADE BNCC': record['CÓD. HABILIDADE BNCC'] || '',
    'Ferramentas digitais': '',
    'recursos educacionais digitais': ''
  }));

  const outputFilePath = path.join('src', `${file.replace('.csv', '.json')}`);
  fs.writeFileSync(outputFilePath, JSON.stringify(modifiedRecords, null, 2));
  console.log(`Converted ${file} -> ${path.basename(outputFilePath)} (${modifiedRecords.length} records)`);
});
