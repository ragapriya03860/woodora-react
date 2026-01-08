// const AboutUs = () => {
//   return (
//     <div className="about">
//       <h2>About WOODORA</h2>

//       <p>
//         WOODORA is a premium furniture brand inspired by modern living and
//         natural wood craftsmanship. We believe furniture should be beautiful,
//         durable, and affordable.
//       </p>

//       <p>
//         Our designs are inspired by Scandinavian and IKEA-style aesthetics,
//         focusing on simplicity, comfort, and sustainability.
//       </p>

//       <p>
//         From sofas to bedroom furniture, every WOODORA product is crafted with
//         quality materials and thoughtful design to bring warmth to your home.
//       </p>

//       <p>
//         Our mission is to make stylish furniture accessible for everyone while
//         maintaining eco-friendly manufacturing practices.
//       </p>
//     </div>
//   );
// };

// export default AboutUs;

import "../styles/AboutUs.css";

const AboutUs = () => {
  return (
    <div className="about-container">
      <h2>About Woodora</h2>
      <p>
        Woodora is committed to creating premium furniture that transforms your living spaces into 
        warm, stylish, and functional environments. Our passion lies in blending modern design 
        with timeless craftsmanship, ensuring every piece tells a story of elegance and comfort.
      </p>

      <div className="brand-details">
        <h3>Our Journey</h3>
        <p>
          Founded in 2020, Woodora started with a vision to provide furniture that not only enhances
          homes aesthetically but also prioritizes durability and sustainability. Over the years, 
          we have grown into a trusted brand, serving thousands of satisfied clients across the country.
        </p>

        <h3>Our Clients</h3>
        <p>
          We take pride in collaborating with both residential and corporate clients. From cozy 
          apartments to expansive offices, Woodora has furnished spaces with elegance and comfort.
          Our clients include interior designers, boutique hotels, startups, and homeowners who 
          value premium craftsmanship.
        </p>

        <h3>Achievements</h3>
        <ul>
          <li>Over 5,000 happy clients served since inception.</li>
          <li>Featured in top interior design magazines and blogs.</li>
          <li>Winner of the 2023 Sustainable Design Award.</li>
          <li>Partnerships with leading architects and designers nationwide.</li>
        </ul>
      </div>

      <div className="mission-vision">
        <div className="mission">
          <h3>Our Mission</h3>
          <p>To create furniture that inspires comfort, elegance, and lasting memories in every home.</p>
        </div>
        <div className="vision">
          <h3>Our Vision</h3>
          <p>To be a globally recognized brand known for quality, innovation, and sustainable design.</p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;

