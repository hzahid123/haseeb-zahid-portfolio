import { MaterialModule } from 'src/app/material.module';
import { Component, OnInit, AfterViewInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import Swiper from 'swiper';
import { SwiperOptions } from 'swiper/types';
import { Pagination, Autoplay } from 'swiper/modules';
import { register } from 'swiper/element/bundle';

import AOS from 'aos';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

// Register Swiper web components
register();

// Configure Swiper modules
Swiper.use([Pagination, Autoplay]);

interface ServiceCategory {
  category: string;
  items: string[];
}

interface Value {
  icon: string;
  iconClass?: string;
  title: string;
  description: string;
}

interface ContentSection {
  title: string;
  paragraphs: string[];
}

interface Mission {
  title: string;
  description: string;
}

interface ServiceData {
  headingdata: string;
  description: string;
  btndiscription: string;
  content: ContentSection;
  mission: Mission;
  vision: Mission;
  services: ServiceCategory[];
  values: Value[];
  title: string;
  imgSrc: string;
  imgoverview: string;
  icon: string;
  category: string;
}

@Component({
  selector: 'app-aboutus',
  standalone: true,
  imports: [
    TablerIconsModule,
    CommonModule,
    MaterialModule
  ],
  templateUrl: './aboutus.component.html',
  styleUrls: ['./aboutus.component.scss'], // Fixed: should be styleUrls (plural)
})
export class AboutusComponent implements  AfterViewInit, OnDestroy {
  private valuesSwiper: Swiper | undefined;
  private leadershipSwiper: Swiper | undefined;
  private isBrowser: boolean;
  
  videoId = ''; // Replace with actual video ID
  safeVideoUrl: SafeResourceUrl;

  constructor(
    private sanitizer: DomSanitizer,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    
    // Initialize safeVideoUrl in constructor to avoid undefined issues
    const videoUrl = `https://www.youtube.com/embed/${this.videoId}?autoplay=1&mute=1`;
    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(videoUrl);
  }


  ngAfterViewInit(): void {
    if (this.isBrowser) {
      // Add a small delay to ensure DOM is fully rendered
      setTimeout(() => {
        this.initSwipers();
      }, 100);
    }
  }

  ngOnDestroy(): void {
    // Clean up Swiper instances
    if (this.valuesSwiper) {
      this.valuesSwiper.destroy(true, true);
    }
    if (this.leadershipSwiper) {
      this.leadershipSwiper.destroy(true, true);
    }
  }

  private initSwipers(): void {
    if (!this.isBrowser) return;

    try {
      if (window.innerWidth <= 768) {
        // Values Swiper
        const valuesSwiperEl = document.querySelector('.valuesSwiper');
        if (valuesSwiperEl && !this.valuesSwiper) {
          this.valuesSwiper = new Swiper('.valuesSwiper', {
            modules: [Pagination, Autoplay],
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            autoplay: {
              delay: 3000,
              disableOnInteraction: false,
            },
            pagination: {
              el: '.valuesSwiper .swiper-pagination',
              clickable: true,
            },
            on: {
              init: () => {
                console.log('Values Swiper initialized');
              }
            }
          });
        }

        // Leadership Swiper
        const leadershipSwiperEl = document.querySelector('.leadershipSwiper');
        if (leadershipSwiperEl && !this.leadershipSwiper) {
          this.leadershipSwiper = new Swiper('.leadershipSwiper', {
            modules: [Pagination, Autoplay],
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            autoplay: {
              delay: 3000,
              disableOnInteraction: false,
            },
            pagination: {
              el: '.leadershipSwiper .swiper-pagination',
              clickable: true,
            },
            on: {
              init: () => {
                console.log('Leadership Swiper initialized');
              }
            }
          });
        }
      }
    } catch (error) {
      console.error('Error initializing Swipers:', error);
    }
  }

  // Service data with proper typing
  service: ServiceData = {
    // Hero section properties
    headingdata: 'I Build Stores & Web Apps That Sell',
    description: 'I am Haseeb Zahid, a software engineer from Lahore (BSCS, UET). I build complete e-commerce stores and business web apps — storefront, admin, database, SEO and deploy — and I take mock interviews through MockLab. No agency: you deal directly with me.',
    btndiscription: 'Let\'s Talk',

    // Content section properties
    content: {
      title: 'About Haseeb',
      paragraphs: [
        'My live proof: Bloom Baby (bloombaby.space), a full Next.js store with admin, orders, coupons and reviews that I built and deployed; AI Signal, an Astro news site with a private admin; and MockLab, my mock interview service.',
        'My stack: C#, ASP.NET Core, Angular, React, TypeScript, Next.js, SQL Server, EF Core, Docker and Azure. Process is preview-first with daily done/remaining reports, so you always know where your project stands.',
      ],
    },

    // Mission and Vision
    mission: {
      title: 'Our Mission',
      description: 'To give small businesses and founders a complete, honest, end-to-end build — store, admin, SEO and deploy — from one developer they can talk to directly.',
    },

    vision: {
      title: 'Our Vision',
      description: 'To be the developer clients in Pakistan, the Gulf and remote worldwide trust for stores and web apps that actually sell — and the mock interviewer who gets candidates ready for real rounds.',
    },

    // Services offered
    services: [
      {
        category: 'E-commerce Stores',
        items: ['Storefront + Admin', 'COD & Shipping Rules', 'Coupons, Reviews, Tracking', 'SEO & Deploy']
      },
      {
        category: 'Business Web Apps & APIs', 
        items: ['ASP.NET Core APIs', 'Angular / React / Next.js', 'SQL Server & EF Core', 'Docker & Azure']
      },
      {
        category: 'Mock Interviews & Support',
        items: ['MockLab Mock Interviews', 'WordPress Rescue', 'Daraz Seller Support', 'Monthly Care']
      }
    ],

    // Core Values with iconClass for CSS styling
    values: [
      {
        icon: 'diamond',
        iconClass: 'quality',
        title: 'End-to-End Build',
        description: 'Storefront, admin, database, SEO and deploy in one hand — nothing falls between two teams.'
      },
      {
        icon: 'palette',
        iconClass: 'design',
        title: 'Preview First',
        description: 'You approve a working preview before launch. No surprises at the end.'
      },
      {
        icon: 'clock',
        iconClass: 'time',
        title: 'Daily Reports',
        description: 'Done / remaining updates every day while I build, in plain language.'
      },
      {
        icon: 'heart_handshake',
        iconClass: 'satisfaction',
        title: 'Direct Deal',
        description: 'No agency, no middleman. You talk to me, I build it, I support it.'
      }
    ],

    // Additional properties
    title: 'Haseeb Zahid — Personal Software Services',
    imgSrc: '/assets/images/projects/bloom-home.jpg',
    imgoverview: '/assets/images/projects/bloom-shop.jpg',
    icon: 'tools',
    category: 'Software Services'
  };

  // Method to handle CTA button click
  onCtaClick(): void {
    // Add your CTA logic here
    console.log('CTA button clicked');
  }

  // Method to handle contact button click
  onContactClick(): void {
    // Add your contact logic here
    console.log('Contact button clicked');
  }
}