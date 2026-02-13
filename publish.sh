#!/bin/bash

# Publish both hoston and hostonai packages
set -e

echo "Publishing hoston..."
npm publish --access public

echo "Publishing hostonai..."
node scripts/publish-hostonai.js

echo "Both packages published!"
