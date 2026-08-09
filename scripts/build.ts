import { $ } from 'bun';
import { generateLab } from './generate-lab';

const root = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const sourceDir = `${root}/site`;
const outputDir = `${root}/dist`;

export async function build() {
  if (!(await Bun.file(`${sourceDir}/index.html`).exists())) {
    throw new Error(`Site source directory is missing: ${sourceDir}`);
  }

  await $`rm -rf ${outputDir}`.quiet();
  await $`mkdir -p ${outputDir}`.quiet();
  await $`cp -R ${sourceDir}/. ${outputDir}`.quiet();
  await generateLab(outputDir);

  return outputDir;
}

if (import.meta.main) {
  try {
    const built = await build();
    console.log(`Built static site → ${built.slice(root.length + 1)}/`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  }
}
