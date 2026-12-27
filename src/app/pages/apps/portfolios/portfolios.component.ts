// src/app/pages/apps/portfolio/portfolios.component.ts
import { Component, OnInit } from '@angular/core';
import { PortfoliosService } from 'src/app/services/apps/servicees/portfolios.service';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatButtonModule } from '@angular/material/button';
import { Location } from '@angular/common';

@Component({
  selector: 'app-portfolios',
  standalone: true,
  imports: [MatCardModule, TablerIconsModule, MatButtonModule],
  templateUrl: './portfolios.component.html',
  styleUrls: ['./portfolios.component.scss']
})
export class PortfoliosComponent implements OnInit {
  portfolios = this.portfoliosService.getPortfolios();
  // featuredPortfolios = this.portfoliosService.getFeaturedPortfolios();

  constructor(
    private portfoliosService: PortfoliosService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  viewPortfolioDetails(id: number): void {
    this.router.navigate(['apps/portfolio/detail', id]);
  }

  toWebp(path: string | null | undefined): string | null {
  if (!path) return null;

  // Only replace raster formats, leave SVG/other as is
  return path.match(/\.(png|jpe?g|gif)$/i)
    ? path.replace(/\.(png|jpe?g|gif)$/i, '.webp')
    : path;
}

}