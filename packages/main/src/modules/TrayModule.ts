import type {AppModule} from '../AppModule.js';
import {ModuleContext} from '../ModuleContext.js';
import {Tray, Menu, nativeImage, BrowserWindow} from 'electron';
import path from 'path';

class TrayModule implements AppModule {
  private tray: Tray | null = null;

  async enable({app}: ModuleContext): Promise<void> {
    await app.whenReady();
    this.createTray(app);

    // Prevent app from quitting when all windows are closed
    app.on('window-all-closed', (e: Event) => {
      e.preventDefault();
    });
  }

  createTray(app: any) {
    // For now, use a simple colored square as icon placeholder
    const icon = nativeImage.createFromPath(path.join(app.getAppPath(), 'buildResources', 'icon.png'));
    
    this.tray = new Tray(icon.isEmpty() ? nativeImage.createEmpty() : icon);
    
    const contextMenu = Menu.buildFromTemplate([
      { label: 'Show Dashboard', click: () => {
        const win = BrowserWindow.getAllWindows().find(w => !w.isDestroyed() && w.getTitle() !== 'Avatar');
        win?.show();
        win?.focus();
      }},
      { type: 'separator' },
      { label: 'Quit', click: () => {
        app.exit();
      }}
    ]);

    this.tray.setToolTip('PM Avatar Bot');
    this.tray.setContextMenu(contextMenu);

    this.tray.on('click', () => {
      const win = BrowserWindow.getAllWindows().find(w => !w.isDestroyed() && w.getTitle() !== 'Avatar');
      if (win?.isVisible()) {
        win.hide();
      } else {
        win?.show();
      }
    });
  }
}

export function createTrayModule() {
  return new TrayModule();
}
