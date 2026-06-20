#!/usr/bin/env node
const axios = require('axios');

const base = process.env.BASE_URL || 'http://localhost:3000';

async function run() {
  try {
    console.log('Checking health ->', `${base}/health`);
    const h = await axios.get(`${base}/health`, { timeout: 5000 }).then(r => r.data);
    console.log('Health:', h);

    if (!h.openai) {
      console.log('OpenAI not configured on server. The server will use fallback replies.');
      process.exit(2);
    }

    console.log('Running OpenAI connectivity check ->', `${base}/openai-check`);
    const check = await axios.get(`${base}/openai-check`, { timeout: 20000 }).then(r => r.data);
    console.log('OpenAI check result:', check);

    if (check.openai && check.ok) {
      console.log('SUCCESS: OpenAI reachable and returned expected token.');
      process.exit(0);
    }

    console.error('FAIL: OpenAI check failed or unexpected reply.');
    process.exit(3);
  } catch (err) {
    console.error('Test script error:', err?.message || err);
    process.exit(4);
  }
}

run();
