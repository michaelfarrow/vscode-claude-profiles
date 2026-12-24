const os = require('os');
const vscode = require('vscode');

exports.activate = (context) => {
  const setting = vscode.workspace.getConfiguration('claudeProfile').get('configDir');
  const terminals = context.environmentVariableCollection;
  terminals.clear();
  if (!setting) return;

  const dir = setting.replace(/^~(?=$|\/)/, os.homedir());
  process.env.CLAUDE_CONFIG_DIR = dir; // Claude panel
  terminals.replace('CLAUDE_CONFIG_DIR', dir); // integrated terminals
};
