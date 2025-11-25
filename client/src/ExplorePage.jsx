import React from 'react';
import { useNavigate } from 'react-router-dom';


import './ExplorePage.css';

// Import images (assuming they're in your assets folder)
import parisImg from './assets/parispackage.jpg';
import baliImg from './assets/bali.jpg';
import losAngelesImg from './assets/losangeles.jpg';
import dubaiImg from './assets/brujkhalifa.jpg';
import maldivesImg from './assets/maldives.jpg';
import singaporeImg from './assets/singapore.jpg';
import egyptImg from './assets/Eygpt.jpg';
import newYorkImg from './assets/newyork.jpg';
import romeImg from './assets/rome.jpg';
import thailandImg from './assets/thailand.jpg';
import tirupathiImg from './assets/tirupathi.jpg';
import pondicherryImg from './assets/pondicherry.jpg';
import manaliImg from './assets/Manali.jpg';
import mysoreImg from './assets/mysore.jpg';
import goaImg from './assets/goa.jpg';

const ExplorePage = () => {
    const navigate = useNavigate();
  // Tour package data
  const packages = [
    {
      id: 1,
      image: parisImg,
      alt: "Paris Tour",
      title: "Romantic Paris, France",
      description: "5 Days / 4 Nights - Eiffel Tower, Seine River Cruise & Louvre Museum.",
      price: "₹89,999"
    },
    {
      id: 2,
      image: baliImg,
      alt: "Bali Tour",
      title: "Beautiful Bali, Indonesia",
      description: "6 Days / 5 Nights - Beaches, Temples & Adventure Sports.",
      price: "₹74,999"
    },
    {
      id: 3,
      image: losAngelesImg,
      alt: "Los Angeles Tour",
      title: "Los Angeles, USA",
      description: "7 Days / 6 Nights - Diverse cultural scene,beautiful beaches & vibrant music industry.",
      price: "₹1,29,999"
    },
    {
      id: 4,
      image: dubaiImg,
      alt: "Dubai Tour",
      title: "Luxury Dubai, UAE",
      description: "4 Days / 3 Nights - Desert Safari, Burj Khalifa & Shopping Festivals.",
      price: "₹64,999"
    },
    {
      id: 5,
      image: maldivesImg,
      alt: "Maldives Tour",
      title: "Tropical Maldives",
      description: "5 Days / 4 Nights - Overwater Villas, Snorkeling & Private Beaches.",
      price: "₹99,999"
    },
    {
      id: 6,
      image: singaporeImg,
      alt: "Singapore Tour",
      title: "Discover Singapore",
      description: "7 Days / 6 Nights - Rich blend of cultures,delicious food & iconic landmarks.",
      price: "₹1,39,999"
    },
    {
      id: 7,
      image: egyptImg,
      alt: "Egypt Tour",
      title: "Historical Egypt",
      description: "6 Days / 5 Nights - Pyramids of Giza, Nile Cruise & Ancient Temples.",
      price: "₹82,999"
    },
    {
      id: 8,
      image: newYorkImg,
      alt: "New York Tour",
      title: "New York City, USA",
      description: "5 Days / 4 Nights - Times Square, Statue of Liberty & Central Park.",
      price: "₹1,10,000"
    },
    {
      id: 9,
      image: romeImg,
      alt: "Rome Tour",
      title: "Classic Rome, Italy",
      description: "5 Days / 4 Nights - Colosseum, Vatican & Roman Streets.",
      price: "₹88,000"
    },
    {
      id: 10,
      image: thailandImg,
      alt: "Thailand Tour",
      title: "Fun in Thailand",
      description: "6 Days / 5 Nights - Bangkok, Phuket, Island Tours & Nightlife.",
      price: "₹69,999"
    },
    {
      id: 11,
      image: tirupathiImg,
      alt: "Tirupathi Tour",
      title: "Divine Abode Tirupathi",
      description: "3 Days / 2 Nights - Devotional tours,Temple visits & rich cultural heritage.",
      price: "₹14,999"
    },
    {
      id: 12,
      image: pondicherryImg,
      alt: "Pondicherry Tour",
      title: "Fresh charm,Pondicherry",
      description: "4 Days / 3 Nights - French-style streets,Auroville & seaside serenity.",
      price: "₹19,999"
    },
    {
      id: 13,
      image: manaliImg,
      alt: "Manali Tour",
      title: "Snowy Paradise Manali",
      description: "4 Days / 3 Nights - Snow adventures,Hidmba temple,trekking & Solang valley.",
      price: "₹24,999"
    },
    {
      id: 14,
      image: mysoreImg,
      alt: "Mysore palace Tour",
      title: "Royal city,Mysore",
      description: "2 Days / 1 Nights - Explore mysore palace,chamundi hills & brindavan Gardens.",
      price: "₹11,999"
    },
    {
      id: 15,
      image: goaImg,
      alt: "Goa Tour",
      title: "Topical heaven,Goa",
      description: "5 Days / 4 Nights - Beaches,Crusises,Water sports & party life.",
      price: "₹29,999"
    }
  ];

  return (
    <div>
      <h2>Top 15 Tour Packages</h2>
      <div className="packages-container">
        {packages.map(pkg => (
          <div key={pkg.id} className="package-card">
            <img src={pkg.image} alt={pkg.alt} />
            <h3>{pkg.title}</h3>
            <p>{pkg.description}</p>
            <p className="price">{pkg.price}</p>
            <button onClick={() => navigate('/login')}>Book Now</button>

          </div>
        ))}
      </div>
    </div>
  );
};

export default ExplorePage;
