// src/app/services/apps/portfolios/portfolios.service.ts
import { Injectable } from '@angular/core';
// Update the import path below to the correct relative path based on your project structure
import { Portfolio, portfolios } from '../../../pages/apps/portfolios/portfolioData';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PortfoliosService {
  private portfoliosList = signal<Portfolio[]>(portfolios);

  constructor() {}

  getPortfolios(): Portfolio[] {
    return this.portfoliosList();
  }

  getPortfolioById(id: number): Portfolio | undefined {
    return this.portfoliosList().find(portfolio => portfolio.id === id);
  }

  // getFeaturedPortfolios(): Portfolio[] {
  //   return this.portfoliosList().filter(portfolio => portfolio.featured);
  // }
}