/* ============================================================
   AHS CENTRAL BUSINESS CONFIGURATION
   ------------------------------------------------------------
   This is the single place to update company information.
   Values in [SQUARE BRACKETS] are placeholders: the website
   renders them as "pending" and never creates a broken link
   from them.

   When a real value is supplied:
     phone     -> becomes a tel: link
     email     -> becomes a mailto: link
     whatsapp  -> floating WhatsApp button appears
     social    -> matching icon appears
     reviewUrl -> Google review button becomes active
     apiEndpoint -> enquiry form can submit online
   ============================================================ */
window.AHS_CONFIG = {
  business: {
    name: 'Aditi Hospitality Services',
    shortName: 'AHS',
    tagline: 'Professional Cleaning & Housekeeping Services',
    description:
      'Aditi Hospitality Services provides professional cleaning and housekeeping solutions for homes, offices and commercial spaces.',
    phone: '8779393194 / 9702944515',
    email: 'aditiservices2213@gmail.com',
    whatsapp: '+91 8779393194',
    whatsappMessage: 'Hello Aditi Hospitality Services, I would like to enquire about your cleaning services.',
    address: '117/9, Maratha Colony, Near Western Express Highway, Santacruz (East), Mumbai - 400055',
    domain: 'aditihospitality.in',
    mapUrl: 'https://maps.app.goo.gl/8a8hmRTNukPNbBSYA',
    // Coordinates resolved from the supplied Google Maps short link (verified 2026-12-11).
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Aditi%20Hospitality%20services&ll=19.0815074,72.8783527&z=16&output=embed',
    reviewUrl: '[GOOGLE_REVIEW_LINK]',
    social: {
      facebook: '[FACEBOOK_URL]',
      instagram: '[INSTAGRAM_URL]',
      linkedin: '[LINKEDIN_URL]'
    },
    // Business hours: provisional, taken from a supplied screenshot.
    // They must NOT be treated as confirmed until the business verifies them.
    hours: {
      confirmed: false,
      schedule: [
        { day: 'Monday', hours: '8:00 AM – 9:00 PM' },
        { day: 'Tuesday', hours: '8:00 AM – 9:00 PM' },
        { day: 'Wednesday', hours: '8:00 AM – 9:00 PM' },
        { day: 'Thursday', hours: '8:00 AM – 9:30 PM' },
        { day: 'Friday', hours: '8:00 AM – 9:00 PM' },
        { day: 'Saturday', hours: '8:00 AM – 9:00 PM' },
        { day: 'Sunday', hours: '8:00 AM – 9:00 PM' }
      ]
    },
    // Client logos: add approved logo files here when supplied.
    clientLogos: []
  },
  contact: {
    // Next.js API endpoint for enquiry submissions. Keep the real URL
    // server-side when deploying; do not commit secrets here.
    apiEndpoint: '[NEXTJS_API_ENDPOINT]'
  },
  services: [
    'Home Cleaning',
    'Office Cleaning',
    'Sofa and Chair Cleaning',
    'Carpet Cleaning',
    'Floor and Marble Care',
    'Deep Cleaning',
    'Pest Control'
  ]
};
