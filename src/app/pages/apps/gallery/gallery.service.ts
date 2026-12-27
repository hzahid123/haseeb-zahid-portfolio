import { Injectable } from '@angular/core';
@Injectable()
export class PhotoService {
    constructor() {}
    getImages(): Promise<any[]> {
        return Promise.resolve([
    { itemImageSrc: '/assets/images/projects/bloom-home.jpg', thumbnailImageSrc: '/assets/images/projects/bloom-home.jpg', alt: 'Bloom Baby — live e-commerce store (bloombaby.space)', category: 'ship' },
    { itemImageSrc: '/assets/images/projects/bloom-shop.jpg', thumbnailImageSrc: '/assets/images/projects/bloom-shop.jpg', alt: 'Bloom Baby — shop page with search, filters and sort', category: 'ship' },
    { itemImageSrc: '/assets/images/projects/bloom-admin.jpg', thumbnailImageSrc: '/assets/images/projects/bloom-admin.jpg', alt: 'Store admin — products, orders, coupons, reviews', category: 'ship' },
    { itemImageSrc: '/assets/images/projects/bloom-mobile.jpg', thumbnailImageSrc: '/assets/images/projects/bloom-mobile.jpg', alt: 'Bloom Baby — mobile storefront', category: 'ship' },
    { itemImageSrc: '/assets/images/projects/mocklab.jpg', thumbnailImageSrc: '/assets/images/projects/mocklab.jpg', alt: 'MockLab — mock interviews with written feedback', category: 'furniture' },
    { itemImageSrc: '/assets/images/projects/bloom-home.jpg', thumbnailImageSrc: '/assets/images/projects/bloom-home.jpg', alt: 'AI Signal — Astro AI news site with private admin', category: 'car' },
    { itemImageSrc: '/assets/images/projects/bloom-shop.jpg', thumbnailImageSrc: '/assets/images/projects/bloom-shop.jpg', alt: 'Business web apps — ASP.NET Core / Angular / React', category: 'car' },
    { itemImageSrc: '/assets/images/projects/bloom-admin.jpg', thumbnailImageSrc: '/assets/images/projects/bloom-admin.jpg', alt: 'WordPress rescue & migration to modern stack', category: 'general' }
        ]);
    }
}
