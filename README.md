# Claude Profile Config Dir

Sets `CLAUDE_CONFIG_DIR` from each VS Code profile's settings, including in WSL.

## Install

1. Download the `.vsix` from the latest release, or build it from a clone with
   `nvm use && npm run package`.
2. In each profile, from a WSL window: **Extensions: Install from VSIX**.
3. Add to the profile's user settings: `"claudeProfile.configDir": "~/.claude-work"`
4. Remove `CLAUDE_CONFIG_DIR` from `claudeCode.environmentVariables` in
   `~/.vscode-server/data/Machine/settings.json`, then reload the window.

VS Code does not guarantee this extension starts before Claude Code. Check that
each profile shows the expected account and session history.

## Release

Bump `version` in `package.json` and push to `main`. If that version has no
release yet, CI tags it, builds the `.vsix` and attaches it to a GitHub release.
