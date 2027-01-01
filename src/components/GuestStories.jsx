import React from 'react';
import Film from './Film.jsx';
import { maps } from '../site.js';
import review1 from '../assets/review1.png';
import review2 from '../assets/review2.png';
import review3 from '../assets/review3.png';
import review4 from '../assets/review4.png';
import review5 from '../assets/review5.png';
import review6 from '../assets/review6.png';
import review7 from '../assets/review7.png';
import review8 from '../assets/review8.png';

const reviews = [
  ['Karan Singh', 'Their kindness and attention to detail made my visit truly special and memorable.', review2],
  ['Hemal Zaveri', 'The resort exceeded my expectations with comfortable accommodations, and the food was superb', review7],
  ['Rohit Moharil', 'The owner couple is very friendly and courteous, they welcome us with smile.', review8],
  ['Kunal', 'This for sure is going to be my go to destination each time I visit tadoba.', review1],
  ['Parag Pandit', 'We stayed at the resort during last week for 3 nights. It was a nice experience.', review4],
  ['Shitanshu Upadhye', 'Gondawana Jungle Resort is nestled amidst lush bamboo plantations, this jungle premium resort offers a perfect blend of modern amenities and nature.', review5],
  ['Harshad Sonawane', 'This is a good place to stay while you are visiting Tadoba Tiger Reserve.', review3],
  ['Profeet Enterprises', 'Extremely warm and courteous staff..', review6],
];

const films = [
  { src: '/media/latest-film.mp4', poster: '/media/latest-film.webp', label: 'Guest from Texas sharing her Tadoba experience', title: 'From Texas to Tadoba', text: 'A guest from Texas shares her Tadoba experience.' },
  { src: '/media/guest-visit.mp4', poster: '/media/guest-visit.webp', label: 'Mrunmayee Deshpande visit to Gondwana, resort-shared film', title: 'Mrunmayee Deshpande at Gondwana', text: 'We were delighted to welcome the Marathi actress to the property.' },
  { src: '/media/guest-story.mp4', poster: '/media/guest-story.webp', label: 'Guest feedback and safari experience film', title: 'Hear it from our guests', text: 'A forest adventure, a warm welcome and a story to share.' },
];

export default function GuestStories() {
  return <section className="section guest-proof" id="reviews" aria-labelledby="guest-proof-title"><div className="container">
    <div className="proof-heading">
      <div><span className="eyebrow">The Gondwana guestbook</span><h2 id="guest-proof-title">Come for the wild. <em>Remember the welcome.</em></h2></div>
      <div className="rating-card"><strong>4.7<span>/5</span></strong><div><span className="review-stars" aria-hidden="true">★★★★★</span><a href={maps} target="_blank" rel="noopener noreferrer">Guest reviews on Google</a></div></div>
    </div>
    <div className="guest-review-grid" role="group" aria-label="Guest reviews" tabIndex={0}>{reviews.map(([name, quote, src]) => <figure className="guest-review" key={name}>
      <span className="review-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
      <blockquote>“{quote}”</blockquote>
      <figcaption>{name}<small>Google review, excerpt</small></figcaption>
      <details><summary>View original review</summary><a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name}'s review screenshot at full size`}><img src={src} alt={`Saved Google review by ${name}, rated five out of five`} loading="lazy" /></a></details>
    </figure>)}</div>
    <p className="rating-source">Rating from a Google listing snapshot; the live rating may change. <a href="https://www.google.co.in/travel/hotels/entity/CgoIjM_mg9emsux-EAE" target="_blank" rel="noopener noreferrer">View source</a></p>
    <div className="guest-films">{films.map((film) => <article className="guest-film" key={film.src}>
      <Film src={film.src} poster={film.poster} label={film.label} />
      <h3>{film.title}</h3><p>{film.text}</p>
    </article>)}</div>
  </div></section>;
}
