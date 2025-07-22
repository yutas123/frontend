import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 4010;

// CORS設定（手動設定）
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.header(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization, x-user-id, x-tenant-id, x-actor-type, x-actor-oid'
  );
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
    return;
  }
  next();
});

// JSONボディのパース
app.use(express.json());

// ログ用ミドルウェア
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Mock データディレクトリ
const mockDir = path.resolve(__dirname, '../__mock__');

/**
 * パスパラメータを含むルートを通常のパスに変換
 * 例: /api/v1/properties/{id} → /api/v1/properties/123
 */
function resolveMockPath(requestPath: string): string | null {
  // 最初に完全一致を試行
  const directPath = path.join(mockDir, requestPath);
  if (fs.existsSync(directPath)) {
    return directPath;
  }

  // パスパラメータを含むルートを探索
  const segments = requestPath.split('/').filter(Boolean);

  function findMatchingPath(currentPath: string, remainingSegments: string[]): string | null {
    if (remainingSegments.length === 0) {
      return currentPath;
    }

    const [currentSegment, ...restSegments] = remainingSegments;
    const fullPath = path.join(currentPath, currentSegment);

    // 直接一致する場合
    if (fs.existsSync(fullPath)) {
      return findMatchingPath(fullPath, restSegments);
    }

    // パスパラメータ（{id}など）を探索
    try {
      const items = fs.readdirSync(currentPath);
      for (const item of items) {
        const itemPath = path.join(currentPath, item);
        if (fs.statSync(itemPath).isDirectory() && item.startsWith('{') && item.endsWith('}')) {
          const result = findMatchingPath(itemPath, restSegments);
          if (result) return result;
        }
      }
    } catch (error) {
      // ディレクトリが存在しない場合は無視
    }

    return null;
  }

  return findMatchingPath(mockDir, segments);
}

/**
 * HTTPステータスコードを決定
 */
function getStatusCode(method: string, data: any): number {
  switch (method.toLowerCase()) {
    case 'post':
      return 201; // Created
    case 'delete':
      if (data?.message === 'No Content') {
        return 204; // No Content
      }
      return 200;
    case 'get':
    case 'put':
    case 'patch':
    default:
      return 200; // OK
  }
}

/**
 * 全てのHTTPメソッドを処理する共通ハンドラ
 */
app.use('/', (req, res) => {
  const requestPath = req.path;
  const method = req.method.toLowerCase();

  // Mock データファイルのパスを解決
  const mockPath = resolveMockPath(requestPath);

  if (!mockPath) {
    console.warn(`[Mock Server] Mock path not found for: ${method.toUpperCase()} ${requestPath}`);
    return res.status(404).json({ error: 'Mock data not found' });
  }

  // HTTPメソッドに対応するJSONファイルを読み取り
  const jsonFilePath = path.join(mockPath, `${method}.json`);

  if (!fs.existsSync(jsonFilePath)) {
    console.warn(`[Mock Server] Mock file not found: ${jsonFilePath}`);
    return res.status(404).json({ error: `Mock data for ${method.toUpperCase()} method not found` });
  }

  try {
    const mockData = JSON.parse(fs.readFileSync(jsonFilePath, 'utf-8'));
    const statusCode = getStatusCode(method, mockData);

    console.log(`[Mock Server] Serving ${method.toUpperCase()} ${requestPath} → ${statusCode}`);

    // 204 No Content の場合はボディを空にする
    if (statusCode === 204) {
      return res.status(204).send();
    }

    res.status(statusCode).json(mockData);
  } catch (error) {
    console.error(`[Mock Server] Error reading mock file: ${jsonFilePath}`, error);
    res.status(500).json({ error: 'Failed to read mock data' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Mock Server running on http://localhost:${PORT}`);
  console.log(`📁 Mock data directory: ${mockDir}`);
  console.log(`📝 Logs will show matched routes and file paths`);
});
