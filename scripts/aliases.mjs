// Some static hosts resolve /works as a directory, others as works.html.
import { copyFile, mkdir } from 'node:fs/promises';
for (const page of ['about', 'works', 'pricing', 'contact']) {
  await mkdir('dist/' + page, { recursive: true });
  await copyFile('dist/' + page + '.html', 'dist/' + page + '/index.html');
}
