#!/usr/bin/env node
// shadcn 컴포넌트를 src/shared/ui에 추가한다.
// shadcn CLI가 utils import를 `from "cn"`(npm 패키지)로 잘못 변환하고 `cn` 패키지를 설치하는 문제가 있어,
// 추가 후 import를 FSD Public API(@/shared/lib)로 바로잡고 잘못 설치된 패키지를 제거한다.
// 사용: npm run ui:add -- button dialog
import { execSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const components = process.argv.slice(2);
if (components.length === 0) {
  console.error('사용법: npm run ui:add -- <component...>');
  process.exit(2);
}

execSync(`npx shadcn@latest add ${components.join(' ')} -y`, { stdio: 'inherit' });

const uiDir = join('src', 'shared', 'ui');
for (const file of readdirSync(uiDir).filter((f) => f.endsWith('.tsx') || f.endsWith('.ts'))) {
  const path = join(uiDir, file);
  const source = readFileSync(path, 'utf8');
  const fixed = source.replace(/from ["']cn["']/g, "from '@/shared/lib'");
  if (fixed !== source) writeFileSync(path, fixed);
}

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
if (pkg.dependencies?.cn) execSync('npm uninstall cn', { stdio: 'inherit' });

execSync(`npx prettier --write ${uiDir}`, { stdio: 'inherit' });
