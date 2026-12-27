import { Component } from '@angular/core';
import { MaterialModule } from 'src/app/material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
@Component({
  selector: 'app-mocklab',
  imports: [MaterialModule, TablerIconsModule],
  templateUrl: './mocklab.component.html',
  styleUrls: ['../theme-pages/landingpage/landingpage.component.scss']
})
export class MocklabComponent {
  tracks = [
    { icon: 'brand-angular', title: 'Frontend', text: 'Angular, React, TypeScript, HTML/CSS and JavaScript interview rounds.' },
    { icon: 'server', title: 'Backend', text: 'C#, ASP.NET Core, APIs, EF Core and system basics for .NET roles.' },
    { icon: 'binary-tree', title: 'DSA', text: 'Data structures and algorithms with live problem solving and complexity talk.' },
    { icon: 'box', title: 'OOP', text: 'Object-oriented concepts asked the way Pakistani software houses ask them.' },
    { icon: 'database', title: 'Database', text: 'SQL Server, queries, joins, indexing and database design questions.' },
    { icon: 'users', title: 'Behavioral', text: 'HR and behavioral rounds: intro, projects, strengths and salary talk.' },
  ];
  steps = [
    { icon: 'list-check', title: '1. Choose your track', text: 'Frontend, Backend, DSA, OOP, Database or Behavioral — pick what your target job needs.' },
    { icon: 'calendar-check', title: '2. Book & pay', text: 'PKR 2,000 per session. Pay via JazzCash/bank and confirm on WhatsApp: +92 304 4756078.' },
    { icon: 'video', title: '3. Real mock session', text: 'A proper interview, not a lecture — questions, follow-ups and pressure like the real round.' },
    { icon: 'file-text', title: '4. Written feedback', text: 'Clear written feedback plus a roadmap of exactly what to fix before your real interview.' },
  ];
}
