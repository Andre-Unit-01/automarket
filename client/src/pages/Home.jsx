import { Link } from "react-router-dom";
import { ArrowRight, Car, ShieldCheck, Search, BadgeCheck } from "lucide-react";
import "./Home.css";

function Home() {
  return (
    <main className="home">
      {/* Hero section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-label">YOUR NEXT VEHICLE STARTS HERE</span>

            <h1>
              Find the Car
              <span> That Moves You.</span>
            </h1>

            <p>
              Discover quality vehicles, explore our inventory, and find the
              right car for your lifestyle and budget.
            </p>

            <div className="hero-buttons">
              <Link to="/vehicles" className="btn-primary">
                Browse Vehicles
                <ArrowRight size={18} />
              </Link>

              <Link to="/vin-decoder" className="btn-secondary">
                Decode VIN
              </Link>
            </div>

            <div className="hero-features">
              <div>
                <ShieldCheck size={20} />
                <span>Trusted Inventory</span>
              </div>

              <div>
                <BadgeCheck size={20} />
                <span>Quality Vehicles</span>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80"
              alt="Luxury vehicle"
            />
          </div>
        </div>
      </section>

      {/* Benefits section */}
      <section className="benefits">
        <div className="benefits-container">
          <div className="benefit-card">
            <Search size={30} />
            <h3>Easy Vehicle Search</h3>
            <p>Find vehicles using search and inventory filters.</p>
          </div>

          <div className="benefit-card">
            <Car size={30} />
            <h3>Explore Inventory</h3>
            <p>Compare vehicle specifications and pricing.</p>
          </div>

          <div className="benefit-card">
            <ShieldCheck size={30} />
            <h3>Vehicle Information</h3>
            <p>Use our VIN decoder to retrieve vehicle information.</p>
          </div>
        </div>
      </section>

      {/* Featured inventory section */}
      <section className="featured">
        <div className="featured-container">
          <div className="featured-heading">
            <div>
              <span className="section-label">EXPLORE AUTOMARKET</span>
              <h2>Find Your Next Vehicle</h2>
              <p>
                Browse our available inventory and discover your next vehicle.
              </p>
            </div>

            <Link to="/vehicles" className="featured-link">
              View All Vehicles
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="featured-placeholder">
            <Car size={48} />

            <h3>Explore Our Inventory</h3>

            <p>Browse available vehicles and find one that fits your needs.</p>

            <Link to="/vehicles" className="btn-primary">
              View Inventory
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* VIN decoder call-to-action */}
      <section className="vin-cta">
        <div className="vin-cta-container">
          <div>
            <span className="section-label">VEHICLE RESEARCH</span>
            <h2>Know More About Your Vehicle</h2>
            <p>
              Enter a 17-character VIN to retrieve available vehicle
              specifications through our VIN decoder.
            </p>
          </div>

          <Link to="/vin-decoder" className="btn-light">
            Decode a VIN
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
