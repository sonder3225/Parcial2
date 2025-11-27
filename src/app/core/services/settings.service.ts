import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private readonly KEY_DARK = 'app:dark';
  private readonly KEY_FONT = 'app:fontSize';

  constructor(){
    // apply stored settings on startup
    try{
      const dark = localStorage.getItem(this.KEY_DARK);
      if (dark !== null) this.applyDark(dark === '1');
      const font = localStorage.getItem(this.KEY_FONT);
      if (font) this.applyFontSize(font);
    } catch(e){
      // ignore storage errors
      console.warn('Could not read settings', e);
    }
  }

  isDark(): boolean{
    return document.body.classList.contains('dark-theme');
  }

  applyDark(on: boolean){
    if (typeof document === 'undefined') return;
    if (on) document.body.classList.add('dark-theme');
    else document.body.classList.remove('dark-theme');
    try{ localStorage.setItem(this.KEY_DARK, on ? '1' : '0'); } catch(e){}
  }

  getFontSize(): string{
    return getComputedStyle(document.documentElement).getPropertyValue('--app-font-size') || '16px';
  }

  applyFontSize(size: string){
    if (typeof document === 'undefined') return;
    document.documentElement.style.setProperty('--app-font-size', size);
    try{ localStorage.setItem(this.KEY_FONT, size); } catch(e){}
  }
}
