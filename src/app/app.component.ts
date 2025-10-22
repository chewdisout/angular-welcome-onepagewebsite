import { Component, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

type Project = { title: string; desc: string; link?: string; tags: string[] };

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  name = 'Vladislavs Andrejevs';
  role = 'Developer';
  tagline = 'I build fast, accessible, and elegant web apps.';
  location = 'Riga, Latvia';

  socials = [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/vladislavs-andrejevs-47347520a/' },
    { label: 'GitHub', url: 'https://github.com/chewdisout' },
    { label: 'Email', url: 'mailto:vladislavs.andrejevs01@gmail.com' },
  ];

  skills = [
    'Angular', 'TypeScript', 'RxJS', 'NgRx', 'HTML', 'SCSS',
    'Node.js', 'REST/GraphQL', 'AWS', 'CI/CD'
  ];

  projects: Project[] = [
    {
      title: 'Sportland Marketplace',
      desc: 'Large-scale e-commerce storefront integrated with Magento 2 (GraphQL/REST), responsive UI, caching and performance tuning.',
      tags: ['React', 'Magento 2', 'GraphQL'],
      link: '#'
    },
    {
      title: 'Smart Routing Systems',
      desc: 'Angular app for logistics routing and dashboards with real-time updates.',
      tags: ['Angular', 'TypeScript', 'AWS'],
      link: '#'
    },
    {
      title: 'LTH Baas — Smartsheet Ops',
      desc: 'Workforce time tracking, scheduling, and logistics dashboards for 1,000+ staff.',
      tags: ['Smartsheet', 'Automation', 'Dashboards']
    }
  ];

  dark = signal<boolean>(false);
  
  readonly year = new Date().getFullYear();
  private fb = inject(FormBuilder);

  constructor() {
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    this.dark.set(prefersDark);

    effect(() => {
      document.documentElement.setAttribute('data-theme', this.dark() ? 'dark' : 'light');
    });
  }

  toggleTheme() { this.dark.update(v => !v); }

  contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  get f() { return this.contactForm.controls; }

  submit() {
    if (this.contactForm.invalid) { this.contactForm.markAllAsTouched(); return; }
    const payload = this.contactForm.value;
    console.log('Contact form submit:', payload);
    alert('Thanks! Your message has been sent.');
    this.contactForm.reset();
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
