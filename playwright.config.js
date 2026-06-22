  import { defineConfig, devices } from '@playwright/test';
  import { start } from 'node:repl';

  export default defineConfig({
    testDir: './tests',
      reporter: [['html'],['list']],
      timeout:30*1000,

      

    use: {
      browserName: 'chromium',
      headless: false,
      viewport: null,
      screenshot:'on',
      trace:'on',
      launchOptions:{
        args:['--start-maximized']
      }
    }
  });