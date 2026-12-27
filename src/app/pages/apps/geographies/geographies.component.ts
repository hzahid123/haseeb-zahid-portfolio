// src/app/pages/apps/services/geographies.component.ts
import { MaterialModule } from 'src/app/material.module';
import { Component, OnInit } from '@angular/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { TranslateModule } from '@ngx-translate/core';
import AOS from 'aos';

@Component({
  selector: 'app-geographies',
  standalone: true,
  imports: [
    TablerIconsModule,
    CommonModule,
    MaterialModule,
    TranslateModule
  ],
  templateUrl: './geographies.component.html',
  styleUrl: './geographies.component.scss'
})
export class GeographiesComponent implements OnInit {
  isRTL = false;
  
  service = {
    imgoverview: '/assets/images/geographies/kk.jpg',
    content: {
      // Kuwait office details
      kuwaitOffice: {
        centerName: 'Haseeb Zahid',
        service: 'E-commerce & Business Web Apps',
        types: 'Private - Express - Trien',
        phone: '+92 304 4756078',
        address: 'Lahore, Pakistan — remote worldwide'
      },
      // Pakistan office details
      pakistanOffice: {
        centerName: 'Haseeb Zahid',
        service: 'E-commerce & Business Web Apps',
        phone: '+92 304 4756078',
        address: 'Lahore, Pakistan — remote worldwide'
      }
    }
  };

  constructor(private translate: TranslateService) {
    // Handle RTL language changes
    this.translate.onLangChange.subscribe(event => {
      this.isRTL = event.lang === 'ar-KW';
    });
  }

  ngOnInit() {
    // Initialize AOS animations
    AOS.init({
      duration: 800,
      once: true,
      offset: 100
    });
  }

  getTranslatedTitle(key: string): { firstPart: string; rest: string } {
    const translated = this.translate.instant(key);
    const [first, ...rest] = translated.split('|');
    return {
      firstPart: first.trim(),
      rest: rest.join('|').trim()
    };
  }
}