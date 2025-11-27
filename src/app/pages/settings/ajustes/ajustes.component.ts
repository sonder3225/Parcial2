import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SettingsService } from '../../../core/services/settings.service';

@Component({
  selector: 'app-ajustes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ajustes.component.html',
  styleUrls: ['./ajustes.component.css']
})
export class AjustesComponent {
  darkMode: boolean = false;
  fontSize: string = '16px';

  fontOptions = [
    { label: 'Pequeña', value: '14px' },
    { label: 'Normal', value: '16px' },
    { label: 'Grande', value: '18px' },
    { label: 'Muy grande', value: '20px' }
  ];

  constructor(private _settings: SettingsService){
    // load initial
    try{
      this.darkMode = this._settings.isDark();
    } catch(e){ this.darkMode = false; }
    try{ this.fontSize = (this._settings.getFontSize() || '16px').trim(); } catch(e){ this.fontSize = '16px'; }
  }

  toggleDark(){
    this.darkMode = !this.darkMode;
    this._settings.applyDark(this.darkMode);
  }

  onFontChange(){
    if (this.fontSize) this._settings.applyFontSize(this.fontSize);
  }
}
