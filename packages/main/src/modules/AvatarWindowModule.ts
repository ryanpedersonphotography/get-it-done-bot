import type {AppModule} from '../AppModule.js';
import {ModuleContext} from '../ModuleContext.js';
import {BrowserWindow, screen} from 'electron';
import type {AppInitConfig} from '../AppInitConfig.js';
import path from 'path';

class AvatarWindowModule implements AppModule {
  readonly #preload: {path: string};
  readonly #renderer: {path: string} | URL;
  private avatarWindow: BrowserWindow | null = null;

  constructor({initConfig}: {initConfig: AppInitConfig}) {
    this.#preload = initConfig.preload;
    this.#renderer = initConfig.renderer;
  }

  async enable({app}: ModuleContext): Promise<void> {
    await app.whenReady();
    this.createAvatarWindow();
  }

  createAvatarWindow() {
    const {width} = screen.getPrimaryDisplay().workAreaSize;
    
    this.avatarWindow = new BrowserWindow({
      width: 200,
      height: 200,
      x: width - 250,
      y: 50,
      frame: false,
      transparent: true,
      alwaysOnTop: true,
      resizable: false,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        preload: this.#preload.path,
      },
    });

    // Make it draggable via CSS
    // In the renderer, use -webkit-app-region: drag

    const avatarUrl = this.#renderer instanceof URL 
      ? new URL('#/avatar', this.#renderer.href).href 
      : `file://${this.#renderer.path}#/avatar`;

    this.avatarWindow.loadURL(avatarUrl);

    this.avatarWindow.on('closed', () => {
      this.avatarWindow = null;
    });
  }
}

export function createAvatarWindowModule(...args: ConstructorParameters<typeof AvatarWindowModule>) {
  return new AvatarWindowModule(...args);
}
