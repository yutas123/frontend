#!/usr/bin/env tsx

/**
 * 簡易的なプレビューワーサーバーを起動するスクリプト
 */

import { execSync } from 'node:child_process';
import path from 'node:path';
import readline from 'node:readline';
import express from 'express';

const app = express();
const currentPath = process.cwd();

// サーバーのルートディレクトリを取得
const distArg = process.argv.find((arg) => arg.startsWith('--dist='));
const root = distArg ? distArg.split('=')[1] : 'dist';
const rootDirectory = path.join(currentPath, root);

// ポート番号を取得
const portArg = process.argv.find((a) => a.startsWith('--port='));
const port = portArg ? Number(portArg.split('=')[1]) : Number(process.env.PREVIEW_PORT) || 4173;

// basePath を取得
const basePath = process.env.NEXT_PUBLIC_APP_BASE_PATH || '';

// 静的ファイルの配信設定
if (basePath) {
  // basePath が設定されている場合、basePath でアクセス可能にする
  app.use(basePath, express.static(rootDirectory));
  // ルートでのアクセスもリダイレクト
  app.get('/', (req, res) => {
    res.redirect(basePath + '/');
  });
} else {
  // basePath が設定されていない場合は通常通り
  app.use(express.static(rootDirectory));
}

// 起動
const server = app.listen(port, () => {
  console.log(`Serving static files from ${rootDirectory}`);
  if (basePath) {
    console.log(`Server is running at http://localhost:${port}${basePath}/`);
    console.log(`Root redirect: http://localhost:${port}/ -> http://localhost:${port}${basePath}/`);
  } else {
    console.log(`Server is running at http://localhost:${port}/`);
  }
});

// ポート重複などのエラーハンドリング
server.on('error', async (err: any) => {
  if (err && (err as NodeJS.ErrnoException).code === 'EADDRINUSE') {
    console.error(
      `エラー: ポート ${port} は既に使用されています。` +
        `\n別プロセスがポートを占有しています。以下のコマンドでプロセス ID を調べて終了してください:` +
        `\n  lsof -i :${port} | grep LISTEN` +
        `\n  kill -9 <PID>` +
        `\nまたは 別のポート番号を --port= で指定してください。`
    );

    const answer = await new Promise<string>((resolve) => {
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
      });
      rl.question(`ポート ${port} を占有しているプロセスを kill しますか？ (Y/n): `, (ans) => {
        rl.close();
        resolve(ans.trim());
      });
    });

    if (answer === '' || /^y(es)?$/i.test(answer)) {
      try {
        // lsof -t は PID のみを出力
        const pids = execSync(`lsof -t -i :${port}`).toString().trim().split(/\s+/).filter(Boolean);
        if (pids.length === 0) {
          console.log('対象プロセスが見つかりませんでした。');
        } else {
          for (const pid of pids) {
            execSync(`kill -9 ${pid}`);
            console.log(`PID ${pid} を kill しました。`);
          }
          console.log('完了しました。再度サーバーを起動してください。');
        }
      } catch (killErr) {
        console.error('自動 kill に失敗しました:', killErr);
      }
    }

    process.exit(1);
  } else {
    console.error(err);
    process.exit(1);
  }
});
