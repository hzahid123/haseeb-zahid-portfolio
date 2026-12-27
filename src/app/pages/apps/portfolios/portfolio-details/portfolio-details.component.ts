// src/app/pages/apps/portfolio/portfolio-details.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PortfoliosService } from 'src/app/services/apps/servicees/portfolios.service';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { signal } from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { MatIconModule } from '@angular/material/icon';
import { ScrollService } from 'src/app/services/scroll.service';
import { Location } from '@angular/common';
import { ContactusComponent } from 'src/app/pages/contactus/contactus.component';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-portfolio-details',
  standalone: true,
  imports: [
    MatCardModule,
    MatDividerModule,
    MatButtonModule,
    TablerIconsModule,
    CommonModule,
    MatIconModule,
  ],
  templateUrl: './portfolio-details.component.html',
  styleUrls: ['./portfolio-details.component.scss'],
  animations: [
    trigger('hoverAnimation', [
      state('normal', style({
        transform: 'scale(1)',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
      })),
      state('hovered', style({
        transform: 'scale(1.02)',
        boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
      })),
      transition('normal <=> hovered', animate('200ms ease-in-out'))
    ])
  ]
})
export class PortfolioDetailsComponent implements OnInit, OnDestroy {
  portfolioId!: number;
  portfolio = signal<any>(null);
  private paramSubscription!: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private scrollService: ScrollService,
    private portfoliosService: PortfoliosService,
    private location: Location,
    private dialog: MatDialog,
  ) { }

  ngOnInit(): void {
    // Subscribe to route parameter changes
    this.paramSubscription = this.route.paramMap.subscribe(params => {
      console.log('Route params changed:', params.get('id'));
      this.portfolioId = Number(params.get('id'));
      this.loadPortfolio();
    });
  }

  ngOnDestroy(): void {
    // Clean up subscription to prevent memory leaks
    if (this.paramSubscription) {
      this.paramSubscription.unsubscribe();
    }
  }

  private loadPortfolio(): void {
    const portfolio = this.portfoliosService.getPortfolioById(this.portfolioId);
    if (portfolio) {
      this.portfolio.set(portfolio);
      console.log('Portfolio loaded:', portfolio);
    } else {
      // Just stay here, show not found UI (don't navigate!)
      this.portfolio.set(null);
      console.log('Portfolio not found for ID:', this.portfolioId);
    }
  }

  goToContact() {
    this.scrollService.scrollTo('contact-section');
  }

  get isMobile(): boolean {
    return window.innerWidth <= 768;
  }

  // Add these methods for hover effects
  onHover(card: any) {
    card.state = 'hovered';
  }

  onLeave(card: any) {
    card.state = 'normal';
  }

toWebp(path: string | null | undefined): string | null {
  if (!path) return null;

  // Replace supported formats with .webp
  return path.match(/\.(png|jpe?g|gif)$/i)
    ? path.replace(/\.(png|jpe?g|gif)$/i, '.webp')
    : path;
}


  openContactUsdia() {
    this.dialog.open(ContactusComponent, {
      width: '800px',
      maxWidth: '95vw', // More edge space on mobile
      height: 'auto', // Let content determine height
      maxHeight: '85vh', // Better mobile viewport usage
      panelClass: 'contact-us-dialog',
      backdropClass: 'contact-us-backdrop',
      autoFocus: false,
      disableClose: false
    });
  }

  // In portfolio-details.component.ts - Add this method

downloadPDF() {
  const pdfMap: { [key: number]: string } = {
    1: 'https://raw.githubusercontent.com/hzahid123/haseeb-zahid-portfolio/main/src/assets/project_pdf/jugaro_ecommerce_portfolio.pdf',
    2: 'https://raw.githubusercontent.com/hzahid123/haseeb-zahid-portfolio/main/src/assets/project_pdf/project1.pdf',
    3: 'https://raw.githubusercontent.com/hzahid123/haseeb-zahid-portfolio/main/src/assets/project_pdf/desktop_apps_portfolio.pdf',
    4: 'https://raw.githubusercontent.com/hzahid123/haseeb-zahid-portfolio/main/src/assets/project_pdf/project2.pdf',
    5: 'https://raw.githubusercontent.com/hzahid123/haseeb-zahid-portfolio/main/src/assets/project_pdf/nutritionist_portfolio.pdf',
    6: 'https://raw.githubusercontent.com/hzahid123/haseeb-zahid-portfolio/main/src/assets/project_pdf/wordpress_portfolio.pdf'
  };

  const pdfPath = pdfMap[this.portfolioId];
  
  if (pdfPath) {
    const link = document.createElement('a');
    link.href = pdfPath;
    link.download = `${this.portfolio()?.title.replace(/\s+/g, '_')}_Details.pdf`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
}