import hero1 from '../assets/images/hero-1.jpg';
import hero2 from '../assets/images/hero-2.jpg';
import hero3 from '../assets/images/hero-3.jpg';
import aboutImg from '../assets/images/about-ambulance.jpg';

import pic1 from '../assets/images/pic1 (1).jpeg';
import pic2 from '../assets/images/pic1 (2).jpeg';
import pic3 from '../assets/images/pic1 (3).jpeg';
import pic4 from '../assets/images/pic1 (4).jpeg';
import gallery1 from '../assets/images/gallery-1.jpg';
import gallery2 from '../assets/images/gallery-2.jpg';
import gallery3 from '../assets/images/gallery-3.jpg';
import gallery4 from '../assets/images/gallery-4.jpg';
import gallery5 from '../assets/images/gallery-5.jpg';

export const siteData = {
  businessName: 'Bappa Ambulance Service',
  ownerName: 'Sanjib Ghosh',
  tagline: '24/7 Rapid Emergency & Patient Transport Near Barasat Hospital',
  phone: '7596834496',
  phoneFormatted: '+91 75968 34496',
  whatsappNumber: '917596834496',
  email: 'bg217060@gmail.com',
  address: {
    line1: 'Madhya Kalikapur, Near Barasat Hospital',
    landmark: 'Landmark — Barasat Hospital',
    city: 'Barasat',
    district: 'North 24 Parganas',
    state: 'West Bengal',
    pin: '700124',
    full: 'Madhya Kalikapur, Barasat Hospital, Barasat (Landmark - Barasat Hospital), North 24 Parganas, West Bengal, 700124',
  },
  map: {
    url: 'https://maps.app.goo.gl/pHVw2A7hyG7sj48K6',
    embedUrl:
      'https://maps.google.com/maps?q=Bappa+Ambulance+Service,+22.7230314,88.4919058&z=17&output=embed',
    lat: 22.7230314,
    lng: 88.4919058,
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    badge: '24/7 Emergency Dispatch • Barasat',
    headline: 'Every Second Matters.',
    highlight: 'Rapid Ambulance Care.',
    subheadline:
      'Dedicated 24/7 emergency and patient transfer service stationed at Madhya Kalikapur, right beside Barasat Hospital. Managed by Sanjib Ghosh for immediate, reliable dispatch across North 24 Parganas and West Bengal.',
    slides: [
      {
        image: hero1,
        alt: 'Bappa Ambulance Service emergency vehicle ready for rapid dispatch',
      },
      {
        image: hero2,
        alt: 'Modern life-support ambulance interior with medical equipment',
      },
      {
        image: hero3,
        alt: 'Emergency ambulance stationed near hospital entrance at twilight',
      },
    ],
  },
  about: {
    eyebrow: 'About Us',
    title: 'Trusted Emergency Transport Right Beside Barasat Hospital',
    description:
      'Bappa Ambulance Service, led by Sanjib Ghosh, operates round the clock from Madhya Kalikapur near Barasat Hospital. We are committed to providing prompt, safe, and dignified medical transportation for patients and families across Barasat, North 24 Parganas, and surrounding districts.',
    image: aboutImg,
    imageAlt: 'Modern emergency ambulance vehicle of Bappa Ambulance Service',
    highlights: [
      {
        title: '24/7 Availability',
        detail: 'Day and night emergency dispatch with immediate phone response.',
      },
      {
        title: 'Prime Hospital Proximity',
        detail: 'Stationed at Madhya Kalikapur, steps away from Barasat Hospital.',
      },
      {
        title: 'Direct Owner Coordination',
        detail: 'Personal supervision by Sanjib Ghosh for dependable service.',
      },
      {
        title: 'Safe Patient Handling',
        detail: 'Clean, well-maintained vehicles equipped for secure patient transfer.',
      },
    ],
  },
  services: [
    {
      title: '24/7 Emergency Ambulance',
      description:
        'Immediate dispatch for urgent medical situations in and around Barasat and North 24 Parganas.',
      badge: 'Rapid Response',
    },
    {
      title: 'Hospital-to-Hospital Transfer',
      description:
        'Seamless inter-hospital patient transfers between Barasat Hospital, Kolkata, and district medical centers.',
      badge: 'Inter-Facility',
    },
    {
      title: 'Oxygen-Equipped Transport',
      description:
        'Dedicated oxygen cylinder support during transit for patients requiring continuous respiratory care.',
      badge: 'Life Support',
    },
    {
      title: 'Outstation Patient Transfer',
      description:
        'Reliable long-distance ambulance service across West Bengal with comfortable patient seating and stretcher.',
      badge: 'Long Distance',
    },
  ],
  gallery: [
    {
      src: pic1,
      alt: 'Bappa Ambulance Service vehicle fleet view 1',
      category: 'Fleet',
    },
    {
      src: pic2,
      alt: 'Bappa Ambulance Service vehicle fleet view 2',
      category: 'Fleet',
    },
    {
      src: pic3,
      alt: 'Bappa Ambulance Service vehicle fleet view 3',
      category: 'Fleet',
    },
    {
      src: pic4,
      alt: 'Bappa Ambulance Service vehicle fleet view 4',
      category: 'Fleet',
    },
    {
      src: gallery1,
      alt: 'Medical monitoring and oxygen equipment inside ambulance',
      category: 'Equipment',
    },
    {
      src: gallery2,
      alt: 'Clean air-conditioned ambulance patient cabin and stretcher',
      category: 'Interior',
    },
    {
      src: gallery3,
      alt: 'Emergency ambulance front lighting and readiness',
      category: 'Readiness',
    },
    {
      src: gallery4,
      alt: 'Rear ambulance bay with stretcher ramp and medical storage',
      category: 'Interior',
    },
    {
      src: gallery5,
      alt: 'Portable medical ventilator and emergency trauma kit',
      category: 'Equipment',
    },
  ],
};
