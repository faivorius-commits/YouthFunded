import React from "react";
import EventCalendar from "./EventCalendar";

const eyebrow = {
  fontSize: 10,
  fontWeight: 800,
  letterSpacing: "1.5px",
  textTransform: "uppercase",
  margin: "0 0 12px",
};


function Events() {
return (
<section className="events-page">
  <div className="decor-circle circle-1"></div>
  <div className="decor-circle circle-2"></div>
  <div className="decor-circle circle-3"></div>
  <div className="decor-star star-1">✦</div>
  <div className="decor-star star-2">✦</div>
  <div className="decor-star star-3">✦</div>
  <div className="decor-dot dot-1"></div>
  <div className="decor-dot dot-2"></div>
  <div className="decor-dot dot-3"></div>

  {/* Main Heading */}
  <div className="events-heading">
    <p className="section-label">YOUTHFUNDED · OUR EVENTS</p>
    <h2>Our Events</h2>
  </div>

  <div className="events-page-description">
    <p>Take a look at our past events👀</p>
  </div>

  {/* Featured Event Card */}
  <section className="events-carousel">

      <article className="event-card">
    <img src="/event6-doc1.jpg"
      alt="Partnership Meeting"
    /> <div className="event-content">
      <h3>WWF × YouthFunded Partnership Review</h3>
      <p> A collaborative review meeting with WWF to discuss project progress, share updates, and coordinate the next steps in our wildlife conservation initiatives. </p>
      <div className="event-meta">
        <p> <strong>Date:</strong> December 22, 2026 </p>
        <p>
          <strong>Place:</strong> WWF Jakarta Office
        </p>
      </div>
      <a
        className="event-read-more"
        href="/events/WWFxYouthFunded-Partnership-Review-22/12/26"  >
        Read More <span aria-hidden="true">↗</span>
      </a>
    </div>
  </article>

  <article className="event-card">
    <img src="/event5-doc1.jpg"
      alt="YouthFunded Merchandise"
    /> <div className="event-content">
      <h3>YouthFunded Merchandise Pre-Order</h3>
      <p> A fundraising merchandise initiative by YouthFunded featuring exclusive tote bags, T-shirts, and notebooks. </p>
      <div className="event-meta">
        <p> <strong>Date:</strong> December 2026 </p>
        <p>
          <strong>Place:</strong> Online Pre-Order & Offline Booth
        </p>
      </div>
      <a
        className="event-read-more"
        href="/events/merchandise-open-pre-order"  >
        Read More <span aria-hidden="true">↗</span>
      </a>
    </div>
  </article>
    

  <article className="event-card">
    <img src="/event4-doc1.jpg"
      alt="YouthFunded visit to National Global School"
    /> <div className="event-content">
      <h3>YouthFunded Visit to National Global School</h3>
      <p>  A meaningful day of shared learning, inspiring
        conversations, and new connections with students.
        Together, we celebrated the power of knowledge,
        collaboration, and youth empowerment  </p>
      <div className="event-meta">
        <p> <strong>Date:</strong> November 7, 2026 </p>
        <p>
          <strong>Place:</strong> National Global School
        </p>
      </div>
      <a
        className="event-read-more"
        href="/events/national-global-school-visit"  >
        Read More <span aria-hidden="true">↗</span>
      </a>
    </div>
  </article>

  <article className="event-card">
    <img src="/event3-doc1.jpg"
      alt="Workshop Visit: Panti Asuhan Aisyiyah Tahfidz Quran"
    /> <div className="event-content">
      <h3>Workshop Visit: Aisyiyah Tahfidz Quran Orphanage</h3>
      <p>  A meaningful visit to Aisyiyah Tahfidz Quran Orphanage, bringing compassion, connection, and positive experiences to the community.  </p>
      <div className="event-meta">
        <p> <strong>Date:</strong> November 1, 2026 </p>
        <p>
          <strong>Place:</strong>Aisyiyah Tahfidz Quran Orphanage
        </p>
      </div>
      <a
        className="event-read-more"
        href="/events/workshop-visit-aisyiyah-tahfidz-quran-orphanage"  >
        Read More <span aria-hidden="true">↗</span>
      </a>
    </div>
  </article>  

  <article className="event-card">
    <img src="/event2-doc1.jpg" alt="Workshop Visit: Panti Asuhan Maria Imaculata Bekasi" />
    <div className="event-content">
      <h3>Workshop Visit: Maria Imaculata Orphanage</h3>
      <p>An educational visit dedicated to introducing children to essential financial literacy. Through interactive learning and fun activities, we encouraged smarter and more responsible financial decisions.</p>
      <div className="event-meta">
        <p><strong>Date:</strong>October 24, 2026</p>
        <p><strong>Place:</strong>Maria Imaculata Orphanage, Bekasi</p>
      </div>
      <a className="event-read-more" href="/events/workshop-visit-maria-imaculata-orphanage">Read More <span aria-hidden="true">↗</span></a>
    </div>
  </article>
  {/* Kartu 1 */}
  <article className="event-card">
    <img src="/event1-doc1.jpg" alt="WWF and YouthFunded fundraising event" />
    <div className="event-content">
      <h3>WWF X YouthFunded X Chicco Jericho</h3>
      <p>Collaborated with TUSK Force and WWF on a fundraising initiative to support elephant conservation in Indonesia.</p>
      <div className="event-meta">
        <p><strong>Date:</strong> November 2025 — December 2025</p>
        <p><strong>Place:</strong> Taman Nasional Way Kambas & WWF Jakarta Office</p>
      </div>
      <a className="event-read-more" href="/events/wwf-youthfunded">Read More <span aria-hidden="true">↗</span></a>
    </div>
    </article>
  </section>

  {/* Calendar Introduction */}
  <div className="events-calendar-intro">
    <p>Join our upcoming fundraising initiatives!</p>
  </div>

  {/* Calendar */}
  <EventCalendar />
  
      {/* Support Our Cause */}
      <section className="support-cause"> 

        <div className="support-cause-content">
          <div className="support-cause-poster">
            <img
              src="/prevent-forest-fire-fundraising-poster.jpg"
              alt="YouthFunded Pre-Order Fundraising Merchandise"
            />
          </div>

          <div className="support-cause-info"
            id="support-cause-content"
        >
             <span className="support-cause-tag">
              YouthFunded Pre-Orders Are Open!
            </span>

            <h3>🌳 SHOP FOR A CAUSE WITH YOUTH FUNDED! 🌳</h3>

            <p>
              Every purchase is
              an opportunity to support our cause and spread
              awareness about environmental conservation.
            </p>

            <div className="support-cause-details">
              <div>
                <strong>Available Merchandise</strong>
                <p>
Tote Bag — Rp55.000 <br />
T-Shirt — Rp110.00 <br />
Notebook — Rp28.000 <br />

✨ Special Bundle Deals: <br />
Bundle 1 (1 Tote Bag + 2 Notebooks) — Rp100.000 <br />
Bundle 2 (1 T-Shirt + 2 Notebooks) — Rp155.000<br /> </p>
              </div>

              <div>
               <strong>How to Order</strong>
                <p>Contact our team or visit the order link below.</p>
              </div>

              <div>
                <strong>Contact Person</strong>
                <p>Kristy H. (click link below) </p>
              </div>
            </div>

            <div className="support-cause-actions">
              <a
                href="https://forms.gle/u8Y1fADjbv1ZfZ3r5"
                target="_blank"
                rel="noopener noreferrer"
                className="support-order-button"
              >
                ORDER NOW ↗
              </a>

              <a
                href="https://wa.me/6285900068660"
                target="_blank"
                rel="noopener noreferrer"
                className="support-contact-button"
              >
                CONTACT US
              </a>
            </div>
          </div>
        </div>
      </section>
  
</section>
);
}

export default Events;
