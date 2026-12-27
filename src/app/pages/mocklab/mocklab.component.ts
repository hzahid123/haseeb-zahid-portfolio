import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MaterialModule } from 'src/app/material.module';
import { TablerIconsModule } from 'angular-tabler-icons';

@Component({
  selector: 'app-mocklab',
  imports: [MaterialModule, TablerIconsModule, RouterLink],
  templateUrl: './mocklab.component.html',
  styleUrls: ['../theme-pages/landingpage/landingpage.component.scss', './mocklab.component.scss']
})
export class MocklabComponent implements OnInit {
  section = 'overview';
  constructor(private route: ActivatedRoute) {}
  ngOnInit() { this.section = this.route.snapshot.data['section'] || 'overview'; }

  nav = [
    { label: 'Overview', path: '/mock-lab' },
    { label: 'Tracks', path: '/mock-lab/tracks' },
    { label: 'How it works', path: '/mock-lab/how-it-works' },
    { label: 'Pricing & booking', path: '/mock-lab/pricing' },
    { label: 'FAQ', path: '/mock-lab/faq' },
  ];
  tracks = [
    { icon: 'brand-angular', title: 'Frontend', text: 'Angular, React, TypeScript, HTML/CSS and JavaScript interview rounds.', topics: 'Components & lifecycle, RxJS/state, routing, forms, performance, JS fundamentals' },
    { icon: 'server', title: 'Backend', text: 'C#, ASP.NET Core, APIs, EF Core and system basics for .NET roles.', topics: 'Web API, DI, middleware, EF Core, auth/JWT, clean architecture basics' },
    { icon: 'binary-tree', title: 'DSA', text: 'Data structures and algorithms with live problem solving and complexity talk.', topics: 'Arrays/strings, hashing, trees, recursion, sorting/searching, Big-O' },
    { icon: 'box', title: 'OOP', text: 'Object-oriented concepts asked the way Pakistani software houses ask them.', topics: 'SOLID, abstraction vs interface, polymorphism, design patterns basics' },
    { icon: 'database', title: 'Database', text: 'SQL Server, queries, joins, indexing and database design questions.', topics: 'Joins, normalization, indexes, stored procedures, query optimization' },
    { icon: 'users', title: 'Behavioral', text: 'HR and behavioral rounds: intro, projects, strengths and salary talk.', topics: 'Self-intro, project deep-dive, conflict stories, salary negotiation' },
  ];
  steps = [
    { icon: 'list-check', title: '1. Choose your track', text: 'Frontend, Backend, DSA, OOP, Database or Behavioral — pick what your target job needs. Not sure? Message me your target role and I will suggest the track.' },
    { icon: 'calendar-check', title: '2. Book & pay', text: 'PKR 2,000 per session. Pay via JazzCash or bank transfer, then confirm on WhatsApp: +92 304 4756078. Your slot is confirmed on WhatsApp.' },
    { icon: 'video', title: '3. Real mock session', text: 'A proper interview, not a lecture — questions, follow-ups and pressure like the real round, in the style of Pakistani software houses and remote roles.' },
    { icon: 'file-text', title: '4. Written feedback + roadmap', text: 'Clear written feedback: what was strong, what was weak, and a roadmap of exactly what to fix and in what order before your real interview.' },
  ];
  audience = [
    { icon: 'school', title: 'Fresh graduates', text: 'BSCS/BSSE freshers facing their first software-house interviews who freeze on OOP, DSA or database basics.' },
    { icon: 'briefcase', title: 'Job switchers', text: 'Working developers moving to a better company or remote role who need a realistic technical round first.' },
    { icon: 'target', title: 'Targeted preparation', text: 'You have an interview date and a stack — we rehearse exactly that stack and that round type.' },
  ];
  faqs = [
    { q: 'How much does a MockLab session cost?', a: 'PKR 2,000 per session, including written feedback and a preparation roadmap after the session.' },
    { q: 'How do I book?', a: 'Choose a track, pay via JazzCash or bank transfer, and confirm on WhatsApp at +92 304 4756078. You can also start from the MockLab site: mocklab-haseeb.vercel.app.' },
    { q: 'Who takes the mock interview?', a: 'I do — Haseeb Zahid, software engineer (BSCS, UET Lahore) working with C#/ASP.NET Core, Angular, React and TypeScript. You deal directly with me, no agency or middleman.' },
    { q: 'What do I get after the session?', a: 'Written feedback on your answers and communication, your weak areas ranked by importance, and a roadmap of what to study next and in what order.' },
    { q: 'Which tracks can I choose?', a: 'Frontend, Backend (.NET), DSA, OOP, Database and Behavioral/HR. You can also combine, for example Backend + Database for a .NET role.' },
    { q: 'Is this a course?', a: 'No. It is a realistic mock interview with feedback — the fastest way to find out what will actually trip you in the real round.' },
  ];
}
