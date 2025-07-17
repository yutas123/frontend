import fs from 'fs';
import jsYaml from 'js-yaml';
import path from 'path';
import { fileURLToPath } from 'url';

interface OpenAPIObject {
  paths: Record<
    string,
    {
      get?: {
        summary?: string;
        description?: string;
        responses?: {
          '200'?: {
            content?: {
              'application/json'?: {
                examples?: {
                  mock?: {
                    value: any;
                  };
                };
              };
            };
          };
        };
      };
    }
  >;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

const apiPaths = Object.keys(openapiObject.paths);

const mockDir = path.resolve(__dirname, '../__mock__');
if (!fs.existsSync(mockDir)) {
  fs.mkdirSync(mockDir, { recursive: true });
}

console.log('Generating data files...');
apiPaths.forEach((apiPath, index) => {
  const pathObject = openapiObject.paths[apiPath].get;
  if (
    !pathObject ||
    !pathObject.responses ||
    !pathObject.responses['200'] ||
    !pathObject.responses['200'].content ||
    !pathObject.responses['200'].content['application/json'] ||
    !pathObject.responses['200'].content['application/json'].examples
  ) {
    console.warn(`No examples found for path ${apiPath}`);
    return;
  }

  const examples = pathObject.responses['200']?.content?.['application/json']?.examples;
  if (!examples?.mock?.value) {
    console.warn(`No mock value found for path ${apiPath}`);
    return;
  }

  const fullDirPath = apiPath.split('/').reduce((acc, cur) => {
    if (cur === '') return acc;
    const dir = path.resolve(acc, cur);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
    }
    return dir;
  }, mockDir);

  const dataPath = path.resolve(fullDirPath, 'data.json');

  if (fs.existsSync(dataPath)) {
    console.log(`Skipping ${apiPath} - data.json already exists`);
    return;
  }

  const data = examples.mock.value;
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

  console.log(
    `Generated: {path: '${apiPath}', summary: '${pathObject.summary}', description: '${pathObject.description}'}${index < apiPaths.length - 1 ? ',' : ''}`
  );
});

console.log('Data files generated successfully');
