/*
 * This file defines the content for each page of the flipbook.
 * To customize your magazine, edit the HTML strings in the pages array.
 * You can add or remove pages, embed images stored in the images folder,
 * and adjust text to match your messaging. When adding images, place
 * the files in the 'images' folder and reference them with a relative
 * path like 'images/your-photo.jpg'.
 */

const pages = [
  // Cover page – uses a placeholder image. Replace with your own image
  `
  <!-- Cover page content (wrapper applied in script.js) -->
  <!-- Default cover illustration. Replace 'cover_generated.png' with your own image file name in the images folder if desired -->
  <img src="images/cover_generated.png" alt="Cover image" class="cover-img" />
  <h1>The Picklr Fort Collins</h1>
  <p>Premier indoor pickleball club &amp; community</p>
  `,
  // Introduction page
  `
    <h2>Welcome to The Picklr Fort Collins</h2>
    <p>The Picklr Fort Collins is Colorado’s first indoor pickleball facility built from the ground up. Our 27,000‑square‑foot club features 10 indoor courts with high‑quality outdoor‑style surfacing, pro shop, clinics, private event space, workout and stretching areas, players’ lounge, locker rooms with showers and refreshments. We designed the space with extensive sound baffling and garage‑door style openings to create an open, indoor‑outdoor feel while allowing conversation during play.</p>
  `,
  // Amenities page
  `
    <h2>Amenities</h2>
    <ul>
      <li>10 indoor courts with dedicated permanent lines and nets</li>
      <li>Outdoor‑style surfacing and AI‑assisted coaching technology</li>
      <li>Locker rooms with showers, restrooms and water fountains</li>
      <li>Pro shop, equipment rental and trainers &amp; lessons</li>
      <li>Private event areas, league play and tournaments</li>
      <li>Food and beverage service and players’ lounge</li>
      <li>Free parking</li>
    </ul>
  `,
  // Membership page
  `
    <h2>Membership Benefits</h2>
    <p>Your membership includes:</p>
    <ul>
      <li>Nationwide access to all Picklr locations</li>
      <li>Free court reservations and unlimited open &amp; competitive play</li>
      <li>Unlimited leagues and tournaments</li>
      <li>4 clinic passes per month and 4 guest passes per month</li>
    </ul>
    <h3>Membership Options</h3>
    <table class="pricing-table">
      <thead><tr><th>Plan</th><th>Monthly</th><th>Annual</th></tr></thead>
      <tbody>
        <tr><td>Unlimited</td><td>$139</td><td>$1,449</td></tr>
        <tr><td>Junior</td><td>$79</td><td>N/A</td></tr>
        <tr><td>Social</td><td>$79</td><td>N/A</td></tr>
        <tr><td>Family</td><td>$349</td><td>$3,349</td></tr>
      </tbody>
    </table>
    <p>Members may reserve courts up to 7 days in advance and enjoy unlimited play. Membership starts at $79 per month, and some Medicare supplemental insurance plans are accepted.</p>
  `,
  // Hours & Location page
  `
    <h2>Hours &amp; Location</h2>
    <p>The Picklr Fort Collins is open daily from 6:00&nbsp;AM to midnight. Our address is 1841 Jessup&nbsp;Dr. #100, Fort Collins, CO&nbsp;80525. Contact us at <a href="mailto:fortcollins.co@thepicklrfranchise.com">fortcollins.co@thepicklrfranchise.com</a>.</p>
    <p>We are committed to promoting physical fitness and social connection. Clinics operate 8&nbsp;AM–12&nbsp;PM and 5&nbsp;PM–9&nbsp;PM on weekdays, with sessions on weekend mornings. The City of Fort Collins recognized our opening with an official proclamation on November&nbsp;22,&nbsp;2025.</p>
  `,
  // Events & Clinics page
  `
    <h2>Clinics &amp; Events</h2>
    <p>Improve your game with our professional clinics, offered throughout the week. We host leagues, tournaments and drop‑in sessions for players of all skill levels. Our flexible schedule allows members to book courts for open play, competitive matches or social events.</p>
    <p>The Picklr Fort Collins features private event areas that can be reserved for parties, corporate outings and special celebrations.</p>
  `,
  // Sponsorship page
  `
    <h2>Become a Sponsor</h2>
    <p>The Picklr Fort Collins is more than a club — it’s a community hub. We invite local businesses and partners to join us as sponsors. Your support helps us host tournaments, youth programs and community events while promoting your brand to our engaged members.</p>
    <p>For sponsorship opportunities or to host a party at our facility, please contact <a href="mailto:fortcollins.co@thepicklrfranchise.com">fortcollins.co@thepicklrfranchise.com</a>.</p>
    <h3>Join the Community</h3>
    <p>Ready to play? Visit <a href="https://thepicklr.com/fortcollins" target="_blank" rel="noopener noreferrer">thepicklr.com/fortcollins</a> to become a member, book a court or learn more.</p>
  `,
];