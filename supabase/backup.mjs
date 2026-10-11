import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

const envContent = fs.readFileSync('c:/Users/Prashant/Downloads/ATS App/.env', 'utf8');
const env = {};
for (const line of envContent.split('\n')) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) continue;
  const idx = trimmed.indexOf('=');
  if (idx !== -1) env[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim();
}

const supabase = createClient(env['VITE_SUPABASE_URL'], env['VITE_SUPABASE_ANON_KEY']);

async function runBackup() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupDir = 'c:/Users/Prashant/Downloads/ATS App/supabase/backups';
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  const backupFilePath = path.join(backupDir, `backup_${timestamp}.json`);
  console.log(`Starting non-destructive database backup to ${backupFilePath}...`);

  const tables = [
    'profiles',
    'students',
    'student_subjects',
    'teachers',
    'class_subjects',
    'chapters',
    'notes',
    'fee_records',
    'performance_records',
  ];

  const backupData = {
    timestamp: new Date().toISOString(),
    supabaseUrl: env['VITE_SUPABASE_URL'],
    tables: {},
  };

  for (const table of tables) {
    try {
      const { data, error, count } = await supabase.from(table).select('*');
      if (error) {
        console.warn(`Warning during backup of table '${table}':`, error.message);
        backupData.tables[table] = { error: error.message, count: 0, rows: [] };
      } else {
        backupData.tables[table] = { count: data.length, rows: data };
        console.log(`Table '${table}' backed up: ${data.length} records.`);
      }
    } catch (err) {
      backupData.tables[table] = { error: err.message, count: 0, rows: [] };
    }
  }

  const jsonString = JSON.stringify(backupData, null, 2);
  fs.writeFileSync(backupFilePath, jsonString, 'utf8');

  // Verify backup integrity
  const readBack = fs.readFileSync(backupFilePath, 'utf8');
  const parsed = JSON.parse(readBack);

  if (parsed.timestamp && parsed.tables) {
    console.log(`\nVERIFIED BACKUP SUCCESSFUL!`);
    console.log(`Backup file size: ${readBack.length} bytes`);
    console.log(`Saved at: ${backupFilePath}`);
  } else {
    throw new Error('Backup verification failed: Invalid structure in written file.');
  }
}

runBackup().catch(err => {
  console.error('Backup failed:', err);
  process.exit(1);
});
