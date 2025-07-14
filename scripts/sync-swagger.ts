#!/usr/bin/env tsx

import { execSync } from 'child_process';
import { copyFileSync, existsSync, readFileSync } from 'fs';

// 環境変数の設定
const SOURCE_SWAGGER_PATH = process.env.SOURCE_SWAGGER_PATH;
const TARGET_PATH = process.env.TARGET_SWAGGER_PATH;

/**
 * swagger.yamlファイルを別のリポジトリから同期する
 * 使用方法:
 * export SOURCE_SWAGGER_PATH=/full/path/to/swagger.yaml
 * bun run scripts/sync-swagger.ts
 */
function syncSwaggerFile() {
  console.log('🔄 Starting swagger.yaml sync...');

  // 環境変数のチェック
  if (!SOURCE_SWAGGER_PATH) {
    console.error('❌ Error: SOURCE_SWAGGER_PATH environment variable not set');
    console.log('💡 Please set environment variable: export SOURCE_SWAGGER_PATH=/full/path/to/swagger.yaml');
    process.exit(1);
  }

  if (!TARGET_PATH) {
    console.error('❌ Error: TARGET_SWAGGER_PATH environment variable not set');
    console.log('💡 Please set environment variable: export TARGET_SWAGGER_PATH=/full/path/to/swagger.yaml');
    process.exit(1);
  }

  // ソースswagger.yamlの存在確認
  if (!existsSync(SOURCE_SWAGGER_PATH)) {
    console.error(`❌ Error: Source swagger.yaml file does not exist: ${SOURCE_SWAGGER_PATH}`);
    process.exit(1);
  }

  try {
    // ファイル内容の読み取りと検証
    console.log(`📖 Reading source file: ${SOURCE_SWAGGER_PATH}`);
    const sourceContent = readFileSync(SOURCE_SWAGGER_PATH, 'utf8');

    // 基本的なYAMLファイル検証
    if (!sourceContent.includes('openapi:') && !sourceContent.includes('swagger:')) {
      console.warn('⚠️  Warning: Source file may not be a valid OpenAPI/Swagger file');
    }

    // ファイルのコピー
    console.log(`📁 Copying swagger.yaml to: ${TARGET_PATH}`);
    copyFileSync(SOURCE_SWAGGER_PATH, TARGET_PATH);

    // コピー成功の検証
    if (existsSync(TARGET_PATH)) {
      const targetContent = readFileSync(TARGET_PATH, 'utf8');
      if (targetContent === sourceContent) {
        console.log('✅ Swagger.yaml sync completed successfully!');
        console.log(`📊 File size: ${sourceContent.length} bytes`);

        // ソースファイルのディレクトリでgit情報を表示
        try {
          const sourceDir = SOURCE_SWAGGER_PATH.substring(0, SOURCE_SWAGGER_PATH.lastIndexOf('/'));
          const gitInfo = execSync(`cd "${sourceDir}" && git log -1 --format="%h %s (%an, %ar)"`, {
            encoding: 'utf8',
          }).trim();
          console.log(`🔄 Source commit: ${gitInfo}`);
        } catch (error) {
          console.log('ℹ️  Source repository git info not available');
        }
      } else {
        throw new Error('File verification failed: copied content does not match source');
      }
    } else {
      throw new Error('Target file was not created');
    }
  } catch (error) {
    console.error('❌ Sync failed:', error);
    process.exit(1);
  }
}

// メイン処理の実行
if (require.main === module) {
  syncSwaggerFile();
}

export { syncSwaggerFile };
