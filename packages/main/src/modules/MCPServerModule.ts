import type {AppModule} from '../AppModule.js';
import {ModuleContext} from '../ModuleContext.js';
import {spawn, ChildProcess} from 'child_process';
import path from 'path';
import {ipcMain} from 'electron';

class MCPServerModule implements AppModule {
  private serverProcess: ChildProcess | null = null;

  async enable({app}: ModuleContext): Promise<void> {
    await app.whenReady();
    this.startServer(app.getAppPath());

    app.on('quit', () => {
      this.stopServer();
    });

    // Simple IPC to check if server is running or restart it
    ipcMain.handle('mcp:status', () => {
      return this.serverProcess !== null && this.serverProcess.exitCode === null;
    });
  }

  private startServer(appPath: string) {
    const serverScript = path.join(appPath, 'services', 'mcp-orchestrator', 'server.py');
    const venvPython = process.platform === 'win32' 
      ? path.join(appPath, 'services', 'mcp-orchestrator', '.venv', 'Scripts', 'python.exe')
      : path.join(appPath, 'services', 'mcp-orchestrator', '.venv', 'bin', 'python3');

    console.log(`Starting MCP server: ${venvPython} ${serverScript}`);

    this.serverProcess = spawn(venvPython, [serverScript], {
      stdio: ['pipe', 'pipe', 'pipe'],
      env: { ...process.env, PYTHONUNBUFFERED: '1' }
    });

    this.serverProcess.stdout?.on('data', (data) => {
      console.log(`[MCP Server STDOUT]: ${data}`);
    });

    this.serverProcess.stderr?.on('data', (data) => {
      console.error(`[MCP Server STDERR]: ${data}`);
    });

    this.serverProcess.on('close', (code) => {
      console.log(`MCP server process exited with code ${code}`);
      this.serverProcess = null;
    });
  }

  private stopServer() {
    if (this.serverProcess) {
      this.serverProcess.kill();
      this.serverProcess = null;
    }
  }
}

export function createMCPServerModule() {
  return new MCPServerModule();
}
