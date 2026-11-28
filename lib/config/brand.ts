/** Canonical domain remains unset until domain ownership and routing are authorized. */
export const brand = {name:'Cred-Vidhya', legalEntity:null, location:'India', contact:{name:'Aman',email:'aman@creditvidya.com',phone:'+91 91691 40169',phoneHref:'tel:+919169140169',whatsapp:'https://wa.me/919169140169'}, social:[], canonicalUrl:process.env.NEXT_PUBLIC_SITE_URL || undefined} as const;
