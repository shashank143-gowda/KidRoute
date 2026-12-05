export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  sublabel: string;
}

export interface RoleCardData {
  id: 'principal' | 'parent' | 'driver';
  title: string;
  badge: string;
  tagline: string;
  accentColor: string;
  bgTint: string;
  capabilities: string[];
  videoSlotId?: VideoSlotKey;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  microAnimation: 'gps' | 'qr' | 'bell' | 'route' | 'sos' | 'reports';
}

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  shortTitle: string;
  description: string;
  actor: string;
  microCaption: string;
  videoSlot: VideoSlotKey;
}

export interface SafetyAlertBubble {
  id: string;
  title: string;
  message: string;
  time: string;
  severity: 'safe' | 'info' | 'warning' | 'sos';
}

export interface SafetyHighlight {
  id: string;
  title: string;
  description: string;
}

export interface AppScreenShowcase {
  role: 'principal' | 'parent' | 'driver';
  label: string;
  headline: string;
  description: string;
  screenImage: string;
  highlights: { title: string; detail: string }[];
}

export interface MapStop {
  id: string;
  name: string;
  time: string;
  studentsWaiting: number;
  status: string;
  progress: number; // 0..1 along SVG path
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  school: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type VideoSlotKey =
  | 'hero-bus'
  | 'step1-driver-start'
  | 'step2-qr-scan'
  | 'step3-parent-alert'
  | 'step4-safe-dropoff'
  | 'parent-notification'
  | 'driver-qr-scan'
  | 'safety-sos'
  | 'cta-sunset-arrival';

export interface VideoSlotConfig {
  id: VideoSlotKey;
  title: string;
  mp4: string;
  webm: string;
  poster: string;
  aspectClass: string;
}

export const siteContent = {
  brand: {
    name: 'KidRoute',
    companyName: 'Zyncryo Technologies',
    careersUrl: import.meta.env.VITE_CAREERS_URL || '',
    tagline: 'Every child. Every ride. Always safe.',
    description:
      'KidRoute connects school principals, parents, and bus drivers on one reassuring safety platform — live GPS tracking, QR boarding attendance, and instant notifications.',
    contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'shashanksmv511@gmail.com',
    supportPhone: '+91 70190 58457',
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '917019058457',
    location: 'Bengaluru & Pan-India School Network',
    geoapifyCredit: 'Powered by Geoapify',
  },

  careers: {
    badge: 'We’re Hiring',
    headline: 'Build safer journeys at Zyncryo Technologies',
    description:
      'Zyncryo Technologies is the engineering team behind KidRoute. Join us to build reliable mobile, mapping, and real-time safety software for schools and families.',
    openTeams: [
      {
        title: 'Frontend & Mobile Engineers',
        detail: 'React, React Native, TypeScript, real-time GPS UI',
      },
      {
        title: 'Backend & Telemetry Engineers',
        detail: 'High-frequency location streams, alerts, Geoapify routing',
      },
      {
        title: 'School Partnerships & Onboarding',
        detail: 'Help principals and transport teams launch KidRoute smoothly',
      },
    ],
  },

  nav: [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Safety', href: '#safety' },
    { label: 'For Schools', href: '#for-schools' },
    { label: 'FAQ', href: '#faq' },
  ] satisfies NavItem[],

  ctas: {
    primary: 'Request a Demo',
    secondary: 'Download the App',
    contact: 'Contact Us',
  },

  hero: {
    eyebrow: 'Smart School Bus Safety Platform',
    headline: 'Every child. Every ride. Always safe.',
    subheading:
      'Give parents live visibility from doorstep to school gate, empower drivers with one-tap QR boarding, and give principals complete fleet oversight — all in one simple app.',
    chips: ['Live GPS Tracking', 'QR Boarding Attendance', 'Instant Alerts', 'SOS Protection'],
    liveBubble: {
      student: 'Aarav',
      message: 'Aarav boarded 🚌',
      detail: 'Bus #14 • Maple Cross Stop • 07:42 AM',
    },
  },

  // Edit placeholder numbers here in one place
  stats: [
    {
      id: 'buses',
      value: 480,
      suffix: '+',
      label: 'School Buses Tracked',
      sublabel: 'Active morning & afternoon trips',
    },
    {
      id: 'students',
      value: 18500,
      suffix: '+',
      label: 'Students Protected Daily',
      sublabel: 'Verified QR boarding & drop-off',
    },
    {
      id: 'ontime',
      value: 99.4,
      suffix: '%',
      decimals: 1,
      label: 'On-Time Route Accuracy',
      sublabel: 'Live ETA updates for families',
    },
    {
      id: 'alerts',
      value: 120000,
      suffix: '+',
      label: 'Safety Alerts Delivered',
      sublabel: 'Instant boarding & geofence pings',
    },
  ] satisfies StatItem[],

  roles: [
    {
      id: 'principal',
      title: 'Principal',
      badge: 'School Leadership',
      tagline: 'Full campus transport clarity from one unified command view.',
      accentColor: '#0B1F4B',
      bgTint: 'from-[#0B1F4B]/5 to-[#38BDF8]/10',
      capabilities: [
        'Manage students, parents, drivers, buses, and routes effortlessly',
        'Monitor all active buses live across morning and afternoon shifts',
        'Review real-time QR attendance logs and trip completion status',
        'Receive instant overspeed, route-deviation, geofence, and SOS alerts',
        'Access clean daily and monthly transport safety reports',
      ],
    },
    {
      id: 'parent',
      title: 'Parent',
      badge: 'Family Peace of Mind',
      tagline: 'Know exactly when the bus arrives and when your child boards safely.',
      accentColor: '#FFC20E',
      bgTint: 'from-[#FFC20E]/15 to-[#FFF7D6]',
      capabilities: [
        'Track your child’s school bus live on a smooth interactive map',
        'Set and manage preferred morning pickup and afternoon drop-off points',
        'Receive instant QR boarding and safe drop-off notifications',
        'Get automatic geofence alerts minutes before the bus reaches your stop',
        'Stay informed with immediate delay or safety notifications',
      ],
      videoSlotId: 'parent-notification',
    },
    {
      id: 'driver',
      title: 'Driver',
      badge: 'On-Route Companion',
      tagline: 'Distraction-free trip tools built for smooth, punctual school runs.',
      accentColor: '#0284C7',
      bgTint: 'from-[#38BDF8]/15 to-[#E5F2FF]',
      capabilities: [
        'Share accurate live GPS location throughout every active school trip',
        'Start, follow, and complete assigned routes with clear stop lists',
        'Scan student QR badges in under a second during boarding & drop-off',
        'Update student attendance automatically without paper registers',
        'Trigger a dedicated one-tap SOS alert in case of any roadside emergency',
      ],
      videoSlotId: 'driver-qr-scan',
    },
  ] satisfies RoleCardData[],

  features: [
    {
      id: 'live-tracking',
      title: 'Live GPS Bus Tracking',
      description:
        'Follow every school bus in real time with smooth position updates, clear route lines, and accurate stop ETAs powered by Geoapify.',
      tag: 'Real-Time Visibility',
      microAnimation: 'gps',
    },
    {
      id: 'qr-attendance',
      title: 'QR Boarding & Drop-Off',
      description:
        'Drivers scan each student’s unique QR badge in a single tap — creating a verified timestamped attendance record with zero paper lists.',
      tag: 'Verified Check-In',
      microAnimation: 'qr',
    },
    {
      id: 'instant-notifications',
      title: 'Instant Parent Notifications',
      description:
        'Parents receive immediate push alerts when the trip starts, when the bus approaches their pickup zone, and the moment their child boards or exits.',
      tag: 'Zero Guesswork',
      microAnimation: 'bell',
    },
    {
      id: 'route-management',
      title: 'Smart Route & Stop Setup',
      description:
        'Principals can organize buses, assign drivers, map stop sequences, and approve parent pickup coordinates without spreadsheets.',
      tag: 'Effortless Operations',
      microAnimation: 'route',
    },
    {
      id: 'sos-safety',
      title: 'SOS, Geofence & Speed Alerts',
      description:
        'Automated alerts trigger immediately if a bus exceeds safe speed thresholds, leaves its approved route, enters a geofence, or raises an SOS.',
      tag: 'Proactive Protection',
      microAnimation: 'sos',
    },
    {
      id: 'reports',
      title: 'Attendance & Safety Reports',
      description:
        'Exportable summaries give school leadership clear insights into punctuality, ridership attendance, and driver safety compliance.',
      tag: 'Actionable Clarity',
      microAnimation: 'reports',
    },
  ] satisfies FeatureItem[],

  howItWorks: [
    {
      stepNumber: '01',
      title: 'Driver Starts the Trip',
      shortTitle: 'Trip Starts',
      description:
        'Before rolling out, the driver taps "Start Trip" in the KidRoute Driver view. Live GPS sharing activates automatically and parents along the route are notified.',
      actor: 'Driver App',
      microCaption: 'Live GPS stream active • Route #14 locked',
      videoSlot: 'step1-driver-start',
    },
    {
      stepNumber: '02',
      title: 'Child Scans QR Badge',
      shortTitle: 'QR Scanned',
      description:
        'At the bus stop, the child walks aboard and flashes their student QR card. A quick optical beep and green confirmation check marks them safely boarded.',
      actor: 'Student + Driver',
      microCaption: 'QR Verified • Beep + Green Checkmark',
      videoSlot: 'step2-qr-scan',
    },
    {
      stepNumber: '03',
      title: 'Parent Gets Notified Instantly',
      shortTitle: 'Parent Alerted',
      description:
        'Within seconds, parents see "Aarav boarded 🚌" on their phone and watch the bus move smoothly along the route toward school with live ETA updates.',
      actor: 'Parent App',
      microCaption: 'Push alert delivered in < 2 seconds',
      videoSlot: 'step3-parent-alert',
    },
    {
      stepNumber: '04',
      title: 'Safe Drop-Off & School Arrival',
      shortTitle: 'Safe Arrival',
      description:
        'At the school gate or evening home stop, a closing QR scan confirms safe disembarkation, updating both the parent and the principal’s daily log.',
      actor: 'All 3 Roles Synced',
      microCaption: 'Attendance closed • Safe drop-off confirmed',
      videoSlot: 'step4-safe-dropoff',
    },
  ] satisfies HowItWorksStep[],

  safety: {
    eyebrow: '360° Student Safety Architecture',
    headline: 'Proactive alerts before worry ever begins.',
    subheading:
      'Every second on the road is protected by automated geofences, speed monitoring, route deviation detection, and an immediate SOS response line to school leadership.',
    highlights: [
      {
        id: 'geofence',
        title: 'Geofence Arrival & Gate Alerts',
        description:
          'Custom radius zones around every home stop and campus gate trigger timely "Arriving in 3 mins" and "Entered School Campus" alerts.',
      },
      {
        id: 'overspeed',
        title: 'Overspeed & Route-Deviation Alerts',
        description:
          'If a bus exceeds preset speed limits or detours from the assigned corridor, principals receive an instant anomaly flag.',
      },
      {
        id: 'sos',
        title: 'One-Tap Driver SOS Button',
        description:
          'In case of breakdown, traffic incident, or medical need, the driver’s SOS button immediately alerts the principal with exact GPS coordinates.',
      },
      {
        id: 'qr-integrity',
        title: 'Zero Unverified Drop-Offs',
        description:
          'QR boarding and exit scans ensure every student who boards in the morning is accounted for at drop-off.',
      },
    ] satisfies SafetyHighlight[],
    liveBubbles: [
      {
        id: 'b1',
        title: 'QR Boarding Confirmed',
        message: 'Aarav Sharma boarded Bus #14 at Oakwood Stop.',
        time: '07:42 AM',
        severity: 'safe',
      },
      {
        id: 'b2',
        title: 'Geofence Alert',
        message: 'Bus #14 is 400m away — arriving at Maple Cross in 2 mins.',
        time: '07:46 AM',
        severity: 'info',
      },
      {
        id: 'b3',
        title: 'Route Integrity Check',
        message: 'Speed normal (34 km/h) • On approved Geoapify corridor.',
        time: '07:53 AM',
        severity: 'safe',
      },
      {
        id: 'b4',
        title: 'Safety Protocol Triggered',
        message: 'Principal alerted: Route #08 minor detour near Ring Road.',
        time: '08:01 AM',
        severity: 'warning',
      },
      {
        id: 'b5',
        title: 'SOS Priority Signal',
        message: 'Driver SOS acknowledged by Principal Office • Help dispatched.',
        time: '08:04 AM',
        severity: 'sos',
      },
    ] satisfies SafetyAlertBubble[],
  },

  appShowcase: [
    {
      role: 'principal',
      label: 'Principal View',
      headline: 'Total fleet oversight without spreadsheets.',
      description:
        'Inspect active buses, student boarding status, route adherence, and safety alerts across the entire school from a calm, unified interface.',
      screenImage: '/screens/principal.webp',
      highlights: [
        { title: 'Live Fleet Overview', detail: 'Every active bus and route status at a glance.' },
        { title: 'Student & Parent Directory', detail: 'Manage rosters, stops, and guardian contacts.' },
        { title: 'Alert & Report Center', detail: 'Overspeed, deviation, SOS logs, and daily summaries.' },
      ],
    },
    {
      role: 'parent',
      label: 'Parent App',
      headline: 'Reassuring clarity right in your pocket.',
      description:
        'Watch the bus approach on the map, adjust pickup coordinates when needed, and get instant boarding & drop-off confirmations.',
      screenImage: '/screens/parent.webp',
      highlights: [
        { title: 'Live Map & ETA', detail: 'Smooth animated bus location and stop countdown.' },
        { title: 'Pickup Pin Manager', detail: 'Easily set and update home pickup stops.' },
        { title: 'Instant Timeline Feed', detail: 'Boarding, arrival, and safety alerts in real time.' },
      ],
    },
    {
      role: 'driver',
      label: 'Driver App',
      headline: 'Built for one-tap simplicity at every stop.',
      description:
        'Large high-contrast buttons for starting trips, fast camera QR scanning, and automatic attendance updates so drivers stay focused on the road.',
      screenImage: '/screens/driver.webp',
      highlights: [
        { title: 'One-Tap Trip & GPS', detail: 'Instant live location broadcasting per trip.' },
        { title: 'Fast QR Student Scanner', detail: 'Verify boarding & exit in under a second.' },
        { title: 'Direct SOS Trigger', detail: 'Immediate emergency signal to school leadership.' },
      ],
    },
  ] satisfies AppScreenShowcase[],

  mapDemo: {
    eyebrow: 'Interactive Route Preview',
    headline: 'Watch a morning school run unfold in real time.',
    subheading:
      'See how KidRoute animates bus movement, geofence arrival zones, and student boarding status along a live route path — powered by Geoapify mapping.',
    routeLabel: 'Route #14 — Northwood Morning Loop',
    stops: [
      {
        id: 'stop-1',
        name: 'Sunrise Apartments',
        time: '07:30 AM',
        studentsWaiting: 6,
        status: '6 students boarded via QR',
        progress: 0.08,
      },
      {
        id: 'stop-2',
        name: 'Oakwood Park Gate',
        time: '07:38 AM',
        studentsWaiting: 4,
        status: 'Aarav boarded 🚌 • Geofence ping sent',
        progress: 0.34,
      },
      {
        id: 'stop-3',
        name: 'Maple Cross Avenue',
        time: '07:47 AM',
        studentsWaiting: 5,
        status: 'Approaching stop • Parent ETA 2 mins',
        progress: 0.62,
      },
      {
        id: 'stop-4',
        name: 'Greenfield Academy',
        time: '08:02 AM',
        studentsWaiting: 15,
        status: 'Safe campus drop-off • Trip completed',
        progress: 0.94,
      },
    ] satisfies MapStop[],
  },

  testimonials: [
    {
      id: 't1',
      quote:
        'Parents stopped calling the transport desk every morning. With QR boarding and live bus tracking, our entire school commute feels calm and transparent.',
      name: 'Meera Nair',
      role: 'Principal',
      school: 'Oakridge Public School',
    },
    {
      id: 't2',
      quote:
        'Seeing "Aarav boarded" pop up on my phone before I even finish making coffee gives our family complete peace of mind every single school day.',
      name: 'Rohan Deshmukh',
      role: 'Parent of Grade 4 Student',
      school: 'Silverline Academy',
    },
    {
      id: 't3',
      quote:
        'The Driver app takes two taps to start a trip and scanning student QR cards is faster than calling roll. Everyone stays safe and right on schedule.',
      name: 'Vikram Singh',
      role: 'Senior Fleet Driver',
      school: 'Heritage International School',
    },
  ] satisfies TestimonialItem[],

  faqs: [
    {
      id: 'faq-1',
      question: 'Who uses the KidRoute platform?',
      answer:
        'KidRoute is purpose-built for three connected roles: Principals (who manage students, parents, drivers, buses, routes, alerts, and reports), Parents (who track the bus live, manage pickup locations, and get boarding and safety notifications), and Drivers (who share live GPS, run trips, scan student QR codes, and update attendance).',
    },
    {
      id: 'faq-2',
      question: 'How does QR-based boarding and drop-off attendance work?',
      answer:
        'Each student receives a unique QR badge (on their school ID card or bag tag). When stepping onto or off the bus, the driver scans the QR code using the KidRoute Driver app. Within seconds, attendance is logged and parents receive an instant boarding or drop-off notification.',
    },
    {
      id: 'faq-3',
      question: 'What safety alerts does KidRoute support?',
      answer:
        'KidRoute includes real-time geofence alerts when a bus nears a stop or enters campus, automated overspeed alerts, route-deviation warnings if a bus leaves its assigned corridor, and a one-tap SOS button that notifies the principal immediately with live GPS coordinates.',
    },
    {
      id: 'faq-4',
      question: 'How do schools get started with KidRoute?',
      answer:
        'Click "Request a Demo" below and share your school details. Our onboarding team will walk your principal and transport staff through a live walkthrough of the Principal, Parent, and Driver experiences.',
    },
    {
      id: 'faq-5',
      question: 'What powers KidRoute’s maps and route geometry?',
      answer:
        'KidRoute’s route paths, geocoding, and interactive bus map visualization are powered by Geoapify for crisp, reliable location accuracy.',
    },
    {
      id: 'faq-6',
      question: 'Can parents update their child’s pickup location?',
      answer:
        'Yes. Parents can manage their designated pickup and drop-off locations directly in the Parent app, keeping route coordinators and drivers aligned.',
    },
  ] satisfies FaqItem[],

  videoSlots: {
    'hero-bus': {
      id: 'hero-bus',
      title: 'Morning school bus route',
      mp4: '/videos/hero-bus.mp4',
      webm: '/videos/hero-bus.webm',
      poster: '/posters/hero-bus.webp',
      aspectClass: 'aspect-video',
    },
    'step1-driver-start': {
      id: 'step1-driver-start',
      title: 'Driver starts trip',
      mp4: '/videos/step1-driver-start.mp4',
      webm: '/videos/step1-driver-start.webm',
      poster: '/posters/step1-driver-start.webp',
      aspectClass: 'aspect-video',
    },
    'step2-qr-scan': {
      id: 'step2-qr-scan',
      title: 'Child scans QR code',
      mp4: '/videos/step2-qr-scan.mp4',
      webm: '/videos/step2-qr-scan.webm',
      poster: '/posters/step2-qr-scan.webp',
      aspectClass: 'aspect-video',
    },
    'step3-parent-alert': {
      id: 'step3-parent-alert',
      title: 'Parent receives instant notification',
      mp4: '/videos/step3-parent-alert.mp4',
      webm: '/videos/step3-parent-alert.webm',
      poster: '/posters/step3-parent-alert.webp',
      aspectClass: 'aspect-video',
    },
    'step4-safe-dropoff': {
      id: 'step4-safe-dropoff',
      title: 'Safe drop-off at school gate',
      mp4: '/videos/step4-safe-dropoff.mp4',
      webm: '/videos/step4-safe-dropoff.webm',
      poster: '/posters/step4-safe-dropoff.webp',
      aspectClass: 'aspect-video',
    },
    'parent-notification': {
      id: 'parent-notification',
      title: 'Parent relieved smile on boarding alert',
      mp4: '/videos/parent-notification.mp4',
      webm: '/videos/parent-notification.webm',
      poster: '/posters/parent-notification.webp',
      aspectClass: 'aspect-[4/3]',
    },
    'driver-qr-scan': {
      id: 'driver-qr-scan',
      title: 'Driver scanning student QR card',
      mp4: '/videos/driver-qr-scan.mp4',
      webm: '/videos/driver-qr-scan.webm',
      poster: '/posters/driver-qr-scan.webp',
      aspectClass: 'aspect-[4/3]',
    },
    'safety-sos': {
      id: 'safety-sos',
      title: 'SOS alert and principal response',
      mp4: '/videos/safety-sos.mp4',
      webm: '/videos/safety-sos.webm',
      poster: '/posters/safety-sos.webp',
      aspectClass: 'aspect-video',
    },
    'cta-sunset-arrival': {
      id: 'cta-sunset-arrival',
      title: 'School bus arriving at sunset gate',
      mp4: '/videos/cta-sunset-arrival.mp4',
      webm: '/videos/cta-sunset-arrival.webm',
      poster: '/posters/cta-sunset-arrival.webp',
      aspectClass: 'aspect-video',
    },
  } satisfies Record<VideoSlotKey, VideoSlotConfig>,

  appStores: {
    appleUrl: '#demo',
    googleUrl: '#demo',
  },

  socialLinks: [
    { label: 'LinkedIn', href: '#demo' },
    { label: 'Instagram', href: '#demo' },
    { label: 'YouTube', href: '#demo' },
    { label: 'X', href: '#demo' },
  ],
};
