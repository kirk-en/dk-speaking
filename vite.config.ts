import {defineConfig} from 'vite';
import {mkdtempSync, mkdirSync, writeFileSync, renameSync, rmSync} from 'node:fs';
import {join, dirname, relative, resolve} from 'node:path';
import {renderSite} from './publish-pages.mjs';

// Each public route is an independent document. Vite processes the actual
// HTML of every page, including its styles, module scripts and photographs.
export default defineConfig(({command}) => {
  const root = process.cwd();
  const pages = renderSite();
  const build = command === 'build';
  const temp = build ? mkdtempSync(join(root, 'ivy-build-')) : '';
  const entries: string[] = [];
  if (build) for (const [url, html] of Object.entries(pages)) {
    const entry = join(temp, url === '/' ? 'index.html' : url.slice(1) + '.html');
    mkdirSync(dirname(entry), {recursive:true});
    writeFileSync(entry, String(html));
    entries.push(entry);
  }
  return {
    appType:'mpa',
    plugins:[{
      name:'ivy-public-pages',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const url = (req.url || '/').split('?')[0].replace(/\/$/, '') || '/';
          if (!Object.hasOwn(pages,url)) return next();
          try {
            const html = await server.transformIndexHtml(url,pages[url]);
            res.setHeader('Content-Type','text/html; charset=utf-8');
            res.end(html);
          } catch (error) { next(error); }
        });
      },
      writeBundle({dir}) {
        if (!dir || !temp) throw Error('No Vite output directory');
        for (const entry of entries) {
          const from = resolve(dir, relative(root, entry));
          const to = resolve(dir, relative(temp, entry));
          mkdirSync(dirname(to),{recursive:true});
          renameSync(from, to);
        }
        rmSync(join(dir,relative(root,temp)),{recursive:true,force:true});
      },
      closeBundle() {
        if (temp) rmSync(temp,{recursive:true,force:true});
      }
    }],
    build:{rollupOptions:{input:entries}},
  };
});
