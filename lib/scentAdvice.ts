export const scentAdvice: Record<string, { profile: string; choose: string; consider: string; alternative: string }> = {
  'arctic-wave': { profile: 'Fresh · Aquatic · Citrus', choose: 'You prefer clean, marine freshness with citrus and woods.', consider: 'You want warm sweetness rather than a fresh profile.', alternative: 'desert-tonka' },
  'desert-tonka': { profile: 'Warm · Tonka · Amber', choose: 'You enjoy tonka, amber and a vanilla touch for evenings.', consider: 'You prefer fresh aquatic notes to warmth and sweetness.', alternative: 'arctic-wave' },
  rank: { profile: 'Spice · Woods · Leather touch', choose: 'You enjoy spice, amber and woods with a leather touch.', consider: 'You prefer cool citrus and mint to spice and leather.', alternative: 'zyrox' },
  zyrox: { profile: 'Cool · Citrus · Minty', choose: 'You like citrus, minty coolness and clean musk.', consider: 'You want amber and resin rather than a cool fresh profile.', alternative: 'silent-gold' },
  syra: { profile: 'Floral · Soft musk · Vanilla', choose: 'You enjoy florals with soft musk, a fruity opening and vanilla.', consider: 'You prefer a rose-and-jasmine bouquet without a listed vanilla note.', alternative: 'riva' },
  riva: { profile: 'Ylang-ylang · Rose · Jasmine', choose: 'You enjoy a floral bouquet of ylang-ylang, rose and jasmine.', consider: 'You prefer amber, woods and resin to a floral bouquet.', alternative: 'silent-gold' },
  'silent-gold': { profile: 'Amber · Woods · Resin', choose: 'You enjoy golden amber, a saffron touch and smooth woods.', consider: 'You prefer airy aquatic freshness to amber and resin.', alternative: 'arctic-wave' },
};
