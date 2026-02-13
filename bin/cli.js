#!/usr/bin/env node

const args = process.argv.slice(2);
const cmdName = process.argv[1].includes('hostonai') ? 'HostonAI' : 'Hoston';

if (args.length === 0) {
  console.log(`Hello World from ${cmdName}!`);
  console.log(`\nUsage: ${cmdName.toLowerCase()} <domain>`);
  console.log(`Example: ${cmdName.toLowerCase()} example.com`);
} else {
  console.log(args.join(" "));
}
