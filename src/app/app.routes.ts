import { Routes } from '@angular/router';
// import { BlankComponent } from './layouts/blank/blank.component';
import { FullComponent } from './layouts/full/full.component';

export const routes: Routes = [
  {
    path: '',
    component: FullComponent,
    children: [
      {
        path: '',
        redirectTo: '/landingpage',
        pathMatch: 'full',
      },
     
      {
        path: 'dashboards',
        loadChildren: () =>
          import('./pages/dashboards/dashboards.routes').then(
            (m) => m.DashboardsRoutes
          ),
      },
      {
        path: 'apps',
        loadChildren: () =>
          import('./pages/apps/apps.routes').then((m) => m.AppsRoutes),
      },
     
    
     
      {
        path: 'theme-pages',
        loadChildren: () =>
          import('./pages/theme-pages/theme-pages.routes').then(
            (m) => m.ThemePagesRoutes
          ),
      },
    
      ...['', 'tracks', 'how-it-works', 'pricing', 'faq'].map((section) => ({
        path: section ? `mock-lab/${section}` : 'mock-lab',
        data: { section: section || 'overview' },
        loadComponent: () =>
          import('./pages/mocklab/mocklab.component').then(
            (m) => m.MocklabComponent
          ),
      })),
      {
        path: 'contact',
        redirectTo: '/apps/contactus',
        pathMatch: 'full',
      },
      {
        path: 'landingpage',
        loadChildren: () =>
          import('./pages/theme-pages/landingpage/landingpage.routes').then(
            (m) => m.LandingPageRoutes
          ),
      },
    ],
  },
  
  {
    path: '**',
    redirectTo: 'authentication/error',
  },
];
