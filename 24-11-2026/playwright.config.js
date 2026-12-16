import { defineConfig } from '@playwright/test';
import {loadEnvFile} from "node:process";
loadEnvFile();

export default defineConfig({
  testDir: './tests',
  reporter: 'html',
  expect:{
    timeout : 30*1000
  },  
  use: {
    browserName : 'chromium',
    headless : false,
    screenshot : 'on',
    trace : 'retain-on-failure'
  }

});

