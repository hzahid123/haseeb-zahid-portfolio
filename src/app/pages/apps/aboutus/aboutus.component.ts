import { Component, OnInit, AfterViewInit, AfterViewChecked, NgZone } from '@angular/core';
import Swiper from 'swiper';
import { register } from 'swiper/element/bundle';
import * as AOS from 'aos';
import { TablerIconsModule } from 'angular-tabler-icons';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';

register();

@Component({
  selector: 'app-aboutus',
  standalone: true,
  imports: [TablerIconsModule, CommonModule, MaterialModule],
  templateUrl: './aboutus.component.html',
  styleUrls: ['./aboutus.component.scss'],
})
export class AboutusComponent implements OnInit, AfterViewInit, AfterViewChecked {
  private valuesSwiper: Swiper | undefined;

  constructor(private ngZone: NgZone) {}

  ngOnInit() {
    this.initSwipers();
  }

  // ✅ AOS initialize

  ngAfterViewInit() {
    AOS.init({
      duration: 1000,          // animation speed
      easing: 'ease-in-out',   // smooth animation
      once: false,             // ✅ bar bar chalega
      mirror: false,           // ✅ upar scroll pe dobara na chale
      startEvent: 'DOMContentLoaded'
    });

    // ✅ scroll par har dafa refresh karwana
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', () => {
        AOS.refresh();
      });
    });
  }

  ngAfterViewChecked() {
    AOS.refresh();
  }

  initSwipers() {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      this.valuesSwiper = new Swiper('.valuesSwiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: { delay: 3000, disableOnInteraction: false },
        pagination: { el: '.valuesSwiper .swiper-pagination', clickable: true },
      });
    }
  }

  service = {
    headingdata: 'Building Future-Ready Digital Experiences',
    description:
      'At Haseeb Zahid, we craft scalable, secure, and modern software solutions that empower businesses to grow faster and smarter. Our global team thrives on creativity, innovation, and collaboration.',
    imgSrc: '/assets/images/aboutus/dd.jpg',
    btndiscription: 'Let’s Collaborate',
    content: {
      title: 'Who We Are',
      paragraphs: [
        'Haseeb Zahid is more than just a technology partner—we are problem solvers, innovators, and growth enablers. With expertise across multiple industries, we bring fresh perspectives and tailor-made solutions that make a real difference.',
        'We believe in strong partnerships built on trust, transparency, and a relentless focus on delivering measurable impact for our clients worldwide.',
      ],
    },
  };
}