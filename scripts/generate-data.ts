import fs from 'fs';
import jsYaml from 'js-yaml';
import path from 'path';
import { fileURLToPath } from 'url';

// HTTPメソッドの型定義
type HttpMethod = 'get' | 'post' | 'put' | 'patch' | 'delete' | 'head' | 'options';

// OpenAPIスキーマのインターフェース定義
interface OpenAPIObject {
  paths: Record<
    string,
    {
      // 各HTTPメソッドをサポート
      get?: PathOperation;
      post?: PathOperation;
      put?: PathOperation;
      patch?: PathOperation;
      delete?: PathOperation;
      head?: PathOperation;
      options?: PathOperation;
    }
  >;
  // コンポーネント定義
  components?: {
    schemas?: Record<
      string,
      {
        type?: string;
        example?: any;
        properties?: Record<string, any>;
        items?: {
          $ref?: string;
          example?: any;
        };
      }
    >;
  };
}

// パス操作の共通インターフェース
interface PathOperation {
  summary?: string;
  description?: string;
  responses?: {
    '200'?: ResponseContent;
    '201'?: ResponseContent;
    '204'?: ResponseContent;
    [key: string]: ResponseContent | undefined;
  };
}

// レスポンスコンテンツの共通インターフェース
interface ResponseContent {
  content?: {
    'application/json'?: {
      // 直接定義されたexamples
      examples?: {
        mock?: {
          value: any;
        };
      };
      // スキーマ参照
      schema?: {
        $ref?: string;
        example?: any;
        type?: string;
        properties?: Record<string, any>;
        items?: {
          $ref?: string;
          example?: any;
        };
      };
    };
  };
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// コマンドライン引数の解析
const args = process.argv.slice(2);
const forceOverwrite = args.includes('--force');

const openapiPath = path.resolve(__dirname, '../src/shared/libs/api/openapi.yaml');

if (!fs.existsSync(openapiPath)) {
  throw new Error(`OpenAPI file not found: ${openapiPath}`);
}

const yamlContent = jsYaml.load(fs.readFileSync(openapiPath, 'utf8'));
if (!yamlContent) {
  throw new Error('Failed to load OpenAPI YAML file');
}

const openapiObject = yamlContent as OpenAPIObject;
if (!openapiObject.paths) {
  throw new Error('OpenAPI object does not contain paths');
}

// $ref からスキーマ名を取得する関数
function getSchemaNameFromRef(ref: string): string {
  return ref.replace('#/components/schemas/', '');
}

// スキーマからexampleを再帰的に取得する関数
function getExampleFromSchema(schemaRef: string | undefined, openapiObject: OpenAPIObject): any {
  if (!schemaRef || !openapiObject.components?.schemas) {
    return null;
  }

  const schemaName = getSchemaNameFromRef(schemaRef);
  const schema = openapiObject.components.schemas[schemaName];

  if (!schema) {
    return null;
  }

  // 直接exampleが定義されている場合
  if (schema.example) {
    return schema.example;
  }

  // プロパティからexampleを構築する場合
  if (schema.properties) {
    const example: Record<string, any> = {};
    for (const [key, prop] of Object.entries(schema.properties)) {
      const propSchema = prop as any;
      if (propSchema.example !== undefined) {
        example[key] = propSchema.example;
      } else if (propSchema.$ref) {
        // 参照されたスキーマからexampleを取得
        const refExample = getExampleFromSchema(propSchema.$ref, openapiObject);
        if (refExample !== null) {
          example[key] = refExample;
        }
      } else if (propSchema.type === 'array' && propSchema.items) {
        // 配列型の場合
        if (propSchema.items.example) {
          example[key] = [propSchema.items.example];
        } else if (propSchema.items.$ref) {
          const itemExample = getExampleFromSchema(propSchema.items.$ref, openapiObject);
          if (itemExample !== null) {
            example[key] = [itemExample];
          }
        }
      } else if (propSchema.allOf) {
        // allOf の場合、すべての参照を結合
        const allOfExample = processAllOf(propSchema.allOf, openapiObject);
        if (allOfExample !== null) {
          example[key] = allOfExample;
        }
      } else {
        // 型に基づいてデフォルト値を生成
        example[key] = generateDefaultValue(propSchema);
      }
    }
    if (Object.keys(example).length > 0) {
      return example;
    }
  }

  return null;
}

// 型に基づいてデフォルト値を生成する関数
function generateDefaultValue(propSchema: any): any {
  switch (propSchema.type) {
    case 'string':
      if (propSchema.format === 'date-time') {
        return '2024-01-01T00:00:00.000Z';
      }
      return 'sample-string';
    case 'number':
      return 0;
    case 'integer':
      return 0;
    case 'boolean':
      return false;
    case 'array':
      return [];
    case 'object':
      return {};
    default:
      return null;
  }
}

// allOf を処理する関数
function processAllOf(allOfArray: any[], openapiObject: OpenAPIObject): any {
  const result: Record<string, any> = {};
  
  for (const item of allOfArray) {
    if (item.$ref) {
      // 参照されたスキーマからexampleを取得
      const refExample = getExampleFromSchema(item.$ref, openapiObject);
      if (refExample && typeof refExample === 'object') {
        // オブジェクトの場合は結合
        Object.assign(result, refExample);
      } else if (refExample !== null) {
        // プリミティブな値の場合はそのまま返す
        return refExample;
      }
    } else if (item.properties) {
      // インラインで定義されたプロパティの場合
      const inlineExample: Record<string, any> = {};
      for (const [key, prop] of Object.entries(item.properties)) {
        const propSchema = prop as any;
        if (propSchema.example !== undefined) {
          inlineExample[key] = propSchema.example;
        } else if (propSchema.$ref) {
          const refExample = getExampleFromSchema(propSchema.$ref, openapiObject);
          if (refExample !== null) {
            inlineExample[key] = refExample;
          }
        } else {
          inlineExample[key] = generateDefaultValue(propSchema);
        }
      }
      Object.assign(result, inlineExample);
    }
  }
  
  return Object.keys(result).length > 0 ? result : null;
}

// パス操作からモックデータを取得する関数
function getMockDataFromOperation(operation: PathOperation | undefined, openapiObject: OpenAPIObject): any {
  if (!operation?.responses) {
    return null;
  }

  // 成功レスポンスの優先順位: 200 > 201 > 204 > その他
  const successStatusCodes = ['200', '201', '204'];
  let selectedResponse: ResponseContent | undefined;
  let selectedStatusCode: string | undefined;

  for (const statusCode of successStatusCodes) {
    if (operation.responses[statusCode]) {
      selectedResponse = operation.responses[statusCode];
      selectedStatusCode = statusCode;
      break;
    }
  }

  // 成功レスポンスが見つからない場合は、他の2xxステータスコードを探す
  if (!selectedResponse) {
    for (const [statusCode, response] of Object.entries(operation.responses)) {
      if (statusCode.startsWith('2') && response) {
        selectedResponse = response;
        selectedStatusCode = statusCode;
        break;
      }
    }
  }

  if (!selectedResponse) {
    return null;
  }

  // 204 No Content の場合は空のレスポンスを返す
  if (selectedStatusCode === '204') {
    return { message: 'No Content' };
  }

  // JSON コンテンツが存在しない場合は簡単なメッセージを返す
  if (!selectedResponse.content?.['application/json']) {
    return { message: 'Success' };
  }

  const content = selectedResponse.content['application/json'];

  // 1. まず直接定義されたexamplesを確認
  if (content.examples?.mock?.value) {
    return content.examples.mock.value;
  }

  // 2. schemaのexampleを確認
  if (content.schema?.example) {
    return content.schema.example;
  }

  // 3. schema参照からexampleを取得
  if (content.schema?.$ref) {
    return getExampleFromSchema(content.schema.$ref, openapiObject);
  }

  // 4. 配列型の場合、itemsのexampleを確認
  if (content.schema?.type === 'array' && content.schema.items) {
    if (content.schema.items.example) {
      return [content.schema.items.example];
    }
    if (content.schema.items.$ref) {
      const itemExample = getExampleFromSchema(content.schema.items.$ref, openapiObject);
      return itemExample ? [itemExample] : null;
    }
  }

  return null;
}

const apiPaths = Object.keys(openapiObject.paths);

const mockDir = path.resolve(__dirname, '../__mock__');
if (!fs.existsSync(mockDir)) {
  fs.mkdirSync(mockDir, { recursive: true });
}

console.log('APIエンドポイントを生成中...');
const endpoints: Array<{ method: string; path: string }> = [];

apiPaths.forEach((apiPath) => {
  const pathDefinition = openapiObject.paths[apiPath];
  const httpMethods: HttpMethod[] = ['get', 'post', 'put', 'patch', 'delete', 'head', 'options'];
  
  httpMethods.forEach((method) => {
    if (pathDefinition[method]) {
      endpoints.push({
        method: method.toUpperCase(),
        path: apiPath
      });
    }
  });
});

// Mockデータインポートコードを生成
console.log('Mockデータインポートコードを生成中...');
const mockMappings: string[] = [];

endpoints.forEach((endpoint) => {
  const key = `${endpoint.method}:${endpoint.path}`;
  const mockPath = `../../../../../__mock__${endpoint.path}/${endpoint.method.toLowerCase()}.json`;
  
  // mockファイルが存在するか確認
  const fullMockPath = path.resolve(__dirname, `../__mock__${endpoint.path}/${endpoint.method.toLowerCase()}.json`);
  
  if (fs.existsSync(fullMockPath)) {
    mockMappings.push(`  '${key}': (() => {
    try { return require('${mockPath}'); } catch { return null; }
  })()`);
  } else {
    console.log(`⚠️  Mock file not found: ${fullMockPath}`);
    mockMappings.push(`  // '${key}': null, // Mock file not found`);
  }
});

// エンドポイント配置とMockデータを1つのファイルに結合
const endpointsContent = `
/**
 * 自動生成のAPIエンドポイント配置とMockデータマッピング
 * 手動編集禁止、npm run generate:data で再生成してください
 * 更新日: ${new Date().toLocaleDateString('ja-JP', { year: 'numeric', month: '2-digit', day: '2-digit' })}
 */

export const API_ENDPOINTS = ${JSON.stringify(endpoints, null, 2)} as const;

export type ApiEndpoint = typeof API_ENDPOINTS[number];

// 静的にすべてのmockデータをインポート - webpackの動的require警告を回避
export const MOCK_DATA_MAP: Record<string, any> = {
${mockMappings.join(',\n')}
};

// null値を除外
export const CLEAN_MOCK_DATA = Object.fromEntries(
  Object.entries(MOCK_DATA_MAP).filter(([, value]) => value !== null)
);

console.log(\`[Mock Data] 静的に読み込まれた \${Object.keys(CLEAN_MOCK_DATA).length} 個のmockエンドポイント\`);
`;

const endpointsPath = path.resolve(__dirname, '../src/shared/libs/api/middleware/endpoints.ts');
fs.writeFileSync(endpointsPath, endpointsContent, 'utf-8');
console.log(`✅ Generated ${endpoints.length} endpoints and mock mappings to ${endpointsPath}`);

console.log('データファイルを生成中...');
if (forceOverwrite) {
  console.log('--force オプションが有効です。既存のファイルを上書きします');
}

let totalGenerated = 0;

apiPaths.forEach((apiPath) => {
  const pathDefinition = openapiObject.paths[apiPath];

  // サポートするHTTPメソッドの配列
  const httpMethods: HttpMethod[] = ['get', 'post', 'put', 'patch', 'delete', 'head', 'options'];

  httpMethods.forEach((method) => {
    const operation = pathDefinition[method];

    if (!operation) {
      return; // このメソッドが定義されていない場合はスキップ
    }

    // モックデータを取得
    const mockData = getMockDataFromOperation(operation, openapiObject);

    if (!mockData) {
      console.warn(`${method.toUpperCase()} ${apiPath} にはexampleまたはschema exampleが見つかりません`);
      return;
    }

    // ディレクトリパスを作成
    const fullDirPath = apiPath.split('/').reduce((acc, cur) => {
      if (cur === '') return acc;
      const dir = path.resolve(acc, cur);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir);
      }
      return dir;
    }, mockDir);

    // メソッド名でファイル名を決定（例: get.json, post.json）
    const dataPath = path.resolve(fullDirPath, `${method}.json`);

    // 既存のファイルをスキップ（--forceが指定されていない場合）
    if (fs.existsSync(dataPath) && !forceOverwrite) {
      console.log(`${method.toUpperCase()} ${apiPath} をスキップ - ${method}.jsonが既に存在します`);
      return;
    }

    // データファイルを書き込み
    const fileExists = fs.existsSync(dataPath);
    fs.writeFileSync(dataPath, JSON.stringify(mockData, null, 2));
    totalGenerated++;

    const actionText = fileExists && forceOverwrite ? '上書き完了' : '生成完了';
    console.log(
      `${actionText}: {method: '${method.toUpperCase()}', path: '${apiPath}', summary: '${operation.summary}', description: '${operation.description}'}`
    );
  });
});

console.log(`データファイルの生成が正常に完了しました（合計: ${totalGenerated}ファイル）`);
