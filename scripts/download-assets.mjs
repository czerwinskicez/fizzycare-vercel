/*
  Enhanced asset downloader that automatically downloads all assets
  from the WordPress site and organizes them in the public folder
*/

import scrape from 'website-scraper';
import fs from 'node:fs/promises';
import path from 'node:path';

const urls = [
  'https://restoration-removing-charming-pre.trycloudflare.com/',
  'https://restoration-removing-charming-pre.trycloudflare.com/about/',
  'https://restoration-removing-charming-pre.trycloudflare.com/mission/',
  'https://restoration-removing-charming-pre.trycloudflare.com/services/',
  'https://restoration-removing-charming-pre.trycloudflare.com/contact/',
];

const options = {
  urls: urls,
  directory: './temp-scraped',
  recursive: false,
  maxRecursiveDepth: 0,
  filenameGenerator: 'bySiteStructure',
  resourceSaver: 'fs',
  requestConcurrency: 3,
  sources: [
    {selector: 'img', attr: 'src'},
    {selector: 'img', attr: 'data-src'},
    {selector: 'link[rel="stylesheet"]', attr: 'href'},
    {selector: 'script', attr: 'src'},
    {selector: 'video source', attr: 'src'},
    {selector: 'audio source', attr: 'src'},
    {selector: 'link[rel="icon"]', attr: 'href'},
    {selector: 'link[rel="shortcut icon"]', attr: 'href'},
    {selector: '[style*="background-image"]', attr: 'style'},
  ],
  urlFilter: function(url) {
    // Only download assets from the main domain and common CDNs
    return url.includes('restoration-removing-charming-pre.trycloudflare.com') ||
           url.includes('wp-content') ||
           url.match(/\.(png|jpe?g|gif|svg|webp|ico|mp4|webm|pdf|css|js|woff2?|ttf|eot)$/i);
  },
  plugins: [
    {
      apply: function(registerAction) {
        registerAction('generateFilename', {}, function({resource}) {
          const url = new URL(resource.url);
          let filename = path.basename(url.pathname);
          
          // If no filename, create one from the path
          if (!filename || filename === '/') {
            filename = 'index.html';
          }
          
          // Organize by file type
          const ext = path.extname(filename).toLowerCase();
          if (['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico'].includes(ext)) {
            return `images/${filename}`;
          } else if (['.mp4', '.webm', '.avi', '.mov'].includes(ext)) {
            return `videos/${filename}`;
          } else if (['.css'].includes(ext)) {
            return `styles/${filename}`;
          } else if (['.js'].includes(ext)) {
            return `scripts/${filename}`;
          } else if (['.woff', '.woff2', '.ttf', '.eot'].includes(ext)) {
            return `fonts/${filename}`;
          } else if (['.pdf'].includes(ext)) {
            return `documents/${filename}`;
          }
          
          return filename;
        });
      }
    }
  ]
};

async function organizeAssets() {
  const tempDir = './temp-scraped';
  const publicDir = './public';
  
  try {
    // Ensure public directory exists
    await fs.mkdir(publicDir, { recursive: true });
    
    // Create subdirectories
    const subdirs = ['images', 'videos', 'styles', 'scripts', 'fonts', 'documents'];
    for (const subdir of subdirs) {
      await fs.mkdir(path.join(publicDir, subdir), { recursive: true });
    }
    
    // Find all downloaded assets
    async function findAssets(dir, basePath = '') {
      const items = await fs.readdir(dir, { withFileTypes: true });
      const assets = [];
      
      for (const item of items) {
        const fullPath = path.join(dir, item.name);
        const relativePath = path.join(basePath, item.name);
        
        if (item.isDirectory()) {
          assets.push(...await findAssets(fullPath, relativePath));
        } else if (item.isFile()) {
          const ext = path.extname(item.name).toLowerCase();
          if (['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico', '.mp4', '.webm', '.pdf', '.css', '.js', '.woff', '.woff2', '.ttf', '.eot'].includes(ext)) {
            assets.push({
              source: fullPath,
              name: item.name,
              relativePath: relativePath,
              ext: ext
            });
          }
        }
      }
      
      return assets;
    }
    
    const assets = await findAssets(tempDir);
    console.log(`Found ${assets.length} assets to organize`);
    
    // Copy and organize assets
    let copied = 0;
    for (const asset of assets) {
      let targetDir = 'misc';
      
      if (['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico'].includes(asset.ext)) {
        targetDir = 'images';
      } else if (['.mp4', '.webm', '.avi', '.mov'].includes(asset.ext)) {
        targetDir = 'videos';
      } else if (['.css'].includes(asset.ext)) {
        targetDir = 'styles';
      } else if (['.js'].includes(asset.ext)) {
        targetDir = 'scripts';
      } else if (['.woff', '.woff2', '.ttf', '.eot'].includes(asset.ext)) {
        targetDir = 'fonts';
      } else if (['.pdf'].includes(asset.ext)) {
        targetDir = 'documents';
      }
      
      const targetPath = path.join(publicDir, targetDir, asset.name);
      
      try {
        await fs.copyFile(asset.source, targetPath);
        copied++;
        console.log(`Copied: ${asset.name} -> ${targetDir}/`);
      } catch (err) {
        if (err.code !== 'EEXIST') {
          console.error(`Failed to copy ${asset.name}:`, err.message);
        }
      }
    }
    
    console.log(`Successfully organized ${copied} assets in public folder`);
    
    // Generate asset inventory
    const inventory = {
      timestamp: new Date().toISOString(),
      totalAssets: copied,
      categories: {
        images: assets.filter(a => ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.ico'].includes(a.ext)).length,
        videos: assets.filter(a => ['.mp4', '.webm', '.avi', '.mov'].includes(a.ext)).length,
        styles: assets.filter(a => ['.css'].includes(a.ext)).length,
        scripts: assets.filter(a => ['.js'].includes(a.ext)).length,
        fonts: assets.filter(a => ['.woff', '.woff2', '.ttf', '.eot'].includes(a.ext)).length,
        documents: assets.filter(a => ['.pdf'].includes(a.ext)).length,
      },
      assets: assets.map(a => ({
        name: a.name,
        type: a.ext,
        path: a.relativePath
      }))
    };
    
    await fs.writeFile('./DOWNLOADED_ASSETS.json', JSON.stringify(inventory, null, 2));
    console.log('Created asset inventory: DOWNLOADED_ASSETS.json');
    
  } catch (err) {
    console.error('Error organizing assets:', err);
  }
}

async function cleanupTemp() {
  try {
    await fs.rm('./temp-scraped', { recursive: true, force: true });
    console.log('Cleaned up temporary directory');
  } catch (err) {
    console.error('Error cleaning up:', err);
  }
}

async function main() {
  console.log('Starting asset download...');
  
  try {
    // Download the sites and assets
    const result = await scrape(options);
    console.log(`Successfully scraped ${result.length} pages`);
    
    // Organize assets into public folder
    await organizeAssets();
    
    // Clean up temporary directory
    await cleanupTemp();
    
    console.log('Asset download completed successfully!');
    
  } catch (err) {
    console.error('Error during scraping:', err);
    
    // Try to organize whatever was downloaded
    try {
      await organizeAssets();
      await cleanupTemp();
    } catch (cleanupErr) {
      console.error('Error during cleanup:', cleanupErr);
    }
  }
}

main().catch(console.error);
