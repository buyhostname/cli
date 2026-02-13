# Hoston / HostonAI CLI

## Project Structure

```
/root/cli/
├── .env                      # NPM_TOKEN (gitignored)
├── .gitignore
├── package.json              # Main package config
├── index.js                  # Module entry
├── bin/cli.js                # Shared CLI for both packages
├── publish.sh                # Publishes both packages
└── scripts/
    └── publish-hostonai.js   # Script to publish hostonai variant
```

## Deploy Process

### 1. Update Version

Edit `package.json` and bump the version:

```json
{
  "version": "1.0.3"
}
```

### 2. Publish Both Packages

Run the publish script:

```bash
./publish.sh
```

This will:
1. Publish `hoston` package to npm
2. Temporarily modify package.json to `hostonai`
3. Publish `hostonai` package to npm
4. Restore original package.json

### 3. Verify

```bash
npx hoston@latest
npx hostonai@latest
```

## NPM Token

The npm token is stored in `.env`:

```
NPM_TOKEN=npm_xxxxx
```

Token must be a **granular access token** with "Bypass 2FA" enabled.

To configure npm with the token:

```bash
source .env
npm config set //registry.npmjs.org/:_authToken=$NPM_TOKEN
```

## CLI Usage

```bash
# Shows hello world and usage
npx hoston
npx hostonai

# Echoes whatever is passed
npx hoston example.com
npx hostonai example.com
```
