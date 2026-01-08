import React from "react";
import "./Offers.css";

const offers = [
  {
    id: 1,
    title: "Sofa Combo Deal",
    desc: "Buy any 2 sofas and get 25% OFF",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
  },
  {
    id: 2,
    title: "Dining Set Offer",
    desc: "Buy dining table + 4 chairs and save ₹8,000",
    image:
      "https://images.unsplash.com/photo-1615873968403-89e068629265",
  },
  {
    id: 3,
    title: "Bedroom Comfort Pack",
    desc: "Bed + Mattress combo at 30% OFF",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0",
  },
  {
    id: 4,
    title: "Living Room Makeover",
    desc: "Sofa + Center table + Lamp at 20% OFF",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
  {
    id: 5,
    title: "Storage Special",
    desc: "Buy 2 wardrobes & get free delivery",
    image:
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf",
  },
  {
    id: 6,
    title: "New Home Offer",
    desc: "Flat 35% OFF on orders above ₹75,000",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
  },
];

function Offers() {
  return (
    <div className="offers-page">
      <h2 className="offers-title">Exclusive WOODORA Offers</h2>

      <div className="offers-grid">
        {offers.map((offer) => (
          <div className="offer-card" key={offer.id}>
            <img src={offer.image} alt={offer.title} />
            <div className="offer-content">
              <h3>{offer.title}</h3>
              <p>{offer.desc}</p>
              <button>Shop This Offer</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Offers;
