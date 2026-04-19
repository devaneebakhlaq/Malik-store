
export interface Product {
    id: string;
    brand: string;
    name: string;
    price: string;
    description: string;
    image: string;
    spec: string;
    movement: string;
    case: string;
    resistance: string;
}

export type Screen = 'home' | 'catalog' | 'details' | 'cart';
export type TransitionType = 'push' | 'slide_up' | 'push_back' | 'none';

export const PRODUCTS: Product[] = [
    {
        id: 'royal-oak-15500st',
        brand: 'Audemars Piguet',
        name: 'Royal Oak 15500ST',
        price: '54,200',
        description: 'Stainless Steel • Boutique Exclusive',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWF2tUHIEFZf4kiEOVGlZX3WzYTjMbri-RQeRmZqFFRpMgxDG1o3-vqQ1ujHW6p3WdDRfmA2ZXcMv18LkgUbQdvCcd4QCift1a3E6IezsXKPZYxUOjzTY9LGKIFf1A-jdEs9YRPPi3eY_RK75uatz9Nlzb9wf-vQClBI0H1-8jXP4mXrL16V4m0gSjvYLL7S9R6vag0SaHYuvllJaTMwQhwjzTt4vKJtOvsN9QTkx9rZgb4zxClvEu9uLQF-t_2_EGkM8Cd3NiurY',
        spec: 'Ref. 15500ST',
        movement: 'Calibre 4302',
        case: '41mm Stainless Steel',
        resistance: '50m'
    },
    {
        id: 'overseas-chrono',
        brand: 'Vacheron Constantin',
        name: 'Overseas Chronograph',
        price: '32,000',
        description: 'Deep Blue Dial • Steel Bracelet',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDstZdS3_xAO1l4wFLhswfy2kkgHxtL7FaZGPaTk4zvoi8MREi6mfR4zwMOjH94rYREQJmNEQIBjg9yYWW58iRjCn0C1Lt4V7O_ml949laHZhM__3p6cibrhUNwiugLRH5WOBmrOJxGWvaYrdn_62rtW1Janhpzv3OIql-mAb1ljDnzhC9x0rhbH5vRY26pSjNPiUrqee6RSrgx01pN1ZjRC97R7854Nnres_W5R48VihD6PdSlIYqUz5KZTGa6Y2shJV0aM5eIi4U',
        spec: 'Ref. 5500V',
        movement: 'Calibre 5200',
        case: '42.5mm Stainless Steel',
        resistance: '150m'
    },
    {
        id: 'nautilus-5712',
        brand: 'Patek Philippe',
        name: 'Nautilus 5712/1A',
        price: '98,500',
        description: 'Moon Phase • Power Reserve',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxoVGvmds6WXVI97GJsn4J284ymycqVzcQuDxaIt8HgmtcQXwFzMVEcmLjRAb6Lxz5x-ExFi4YSD30J-DPWEXwtLw6t7o-LhHjM2M3THf4BKOWP3oIA2eYKdjASoxeR4V1-b7xanfSV7jcJ0o096tobWtwgABnhenAluD3pD4uAwji2C9LJ7Hc_h6BUq0UEnHt5NkkTALQqWJ2qboLsI8SgRXzkY68380JmUzWLnaftVjyJYUZ-h95ZAvfYx6UPjBkXP-Lw7dkvXQ',
        spec: 'Ref. 5712/1A',
        movement: 'Calibre 240',
        case: '40mm White Gold',
        resistance: '120m'
    },
    {
        id: 'daytona-116520',
        brand: 'Rolex',
        name: 'Daytona 116520',
        price: '42,000',
        description: 'Stainless Steel • White Dial',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDXWNKZn1X3o9k0yXFqZ0Sx5P-8Ui5jK_JqH7JKu6Z7qV8NhPnJ6xTq4vXRZ4GQXQ',
        spec: 'Ref. 116520',
        movement: 'Calibre 4030',
        case: '40mm Stainless Steel',
        resistance: '100m'
    },
    {
        id: 'submariner-16610',
        brand: 'Rolex',
        name: 'Submariner 16610',
        price: '28,500',
        description: 'Stainless Steel • Black Dial',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDXWNKZn1X3o9k0yXFqZ0Sx5P-8Ui5jK_JqH7JKu6Z7qV8NhPnJ6xTq4vXRZ4GQXQ',
        spec: 'Ref. 16610',
        movement: 'Calibre 3135',
        case: '40mm Stainless Steel',
        resistance: '300m'
    },
    {
        id: 'aquanaut-5167a',
        brand: 'Patek Philippe',
        name: 'Aquanaut 5167A',
        price: '35,000',
        description: 'Stainless Steel • Blue Dial',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDXWNKZn1X3o9k0yXFqZ0Sx5P-8Ui5jK_JqH7JKu6Z7qV8NhPnJ6xTq4vXRZ4GQXQ',
        spec: 'Ref. 5167A',
        movement: 'Calibre 26-650',
        case: '42mm Stainless Steel',
        resistance: '120m'
    },
    {
        id: 'ultra-deep-professional',
        brand: 'Jaeger-LeCoultre',
        name: 'Ultra Deep Professional',
        price: '18,000',
        description: 'Titanium • Professional Diver',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDXWNKZn1X3o9k0yXFqZ0Sx5P-8Ui5jK_JqH7JKu6Z7qV8NhPnJ6xTq4vXRZ4GQXQ',
        spec: 'Ref. Q2018270',
        movement: 'Calibre 899',
        case: '42mm Titanium',
        resistance: '300m'
    },
    {
        id: 'lange-1',
        brand: 'A. Lange & Sohne',
        name: 'Lange 1',
        price: '48,500',
        description: 'White Gold • Outlook Dial',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDXWNKZn1X3o9k0yXFqZ0Sx5P-8Ui5jK_JqH7JKu6Z7qV8NhPnJ6xTq4vXRZ4GQXQ',
        spec: 'Ref. 191.066',
        movement: 'Calibre L901',
        case: '41.9mm White Gold',
        resistance: '140m'
    },
];
