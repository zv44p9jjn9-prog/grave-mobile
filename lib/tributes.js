// Tributes shown when one of the three location QR codes is scanned.
export const TRIBUTES = {
  location01: {
    photo: require('../assets/images/location01.jpg'),
    title: "K. Thompson",
    text: [
      "K. Thompson lived a life defined by innovation, compassion, and determination. After graduating in 1997, he built a successful technology consulting company that helped local businesses embrace the digital age. In 2008, he partnered with civic organizations to launch youth technology workshops, opening new opportunities for hundreds of young people.",
      "His quick wit, generous heart, and adventurous spirit made every gathering brighter. Whether mentoring aspiring professionals or spending time with loved ones, he gave his full attention and kindness to others.",
      "His legacy lives on in the lives he touched and the dreams he helped shape.",
      "- With Love, The Thompson Family",
    ],
  },
  location02: {
    photo: require('../assets/images/location02.jpg'),
    title: "In Loving Memory of Jovita B.",
    text: [
      "For more than a century, Jovita B. witnessed generations grow and flourish. In 1930, she began her career as a schoolteacher, nurturing young minds with patience and dedication. During the 1950s, she worked alongside local officials in literacy and public welfare programs that strengthened her community. She later operated a family-owned textile shop that became a cherished local institution.",
      "Known for her grace, resilience, and boundless generosity, she filled every home she entered with warmth and encouragement. Her stories, traditions, and values will continue to guide future generations.",
      "She leaves behind a legacy of love that time cannot diminish.",
      "- Her Loving Family",
    ],
  },
  location03: {
    photo: require('../assets/images/location03.jpg'),
    title: "In Loving Memory of F. Mendez",
    text: [
      "Born in 1932, F. Mendez dedicated his life to service, integrity, and community. In 1964, he joined the provincial government and became known for helping establish rural infrastructure projects that improved the lives of countless families. Later, in 1981, he founded a small construction firm that provided employment opportunities throughout the region.",
      "Beyond his achievements, he was a loving husband, father, and grandfather whose wisdom guided our family through every season of life. His strength, humility, and unwavering dedication remain an inspiration to us all.",
      "Forever remembered and deeply loved.",
      "- The Mendez Family",
    ],
  },
};

// Accepts the map's QR link, or plain text such as "location 1" or "location01".
export function findTribute(raw, siteUrl) {
  if (raw.includes('://') && !raw.startsWith(`${siteUrl}/geo-map/#`)) return null;
  const match = raw.match(/(?:^|#)location\s*0?([1-3])$/i);
  return match ? TRIBUTES[`location0${match[1]}`] : null;
}
