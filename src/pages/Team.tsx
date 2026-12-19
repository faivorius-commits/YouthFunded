import React from "react";

type Member = {
  name: string;
  role: string;
  image: string;
};

type Division = {
  name: string;
  members: Member[];
};

const founder: Member = {
  name: "Nadine Andini Wirawan",
  role: "Founder",
  image: "/images/founder.jpg",
};

const overallHeads: Member[] = [
  {
    name: "Clara Victoria Tjokro",
    role: "Overall Head",
    image: "/images/clara.jpg",
  },
  {
    name: "Rafaela Miracle Jade Emmanuel Suwignyo",
    role: "Overall Head",
    image: "/images/jade.jpg",
  },
];

const divisions: Division[] = [
  {
    name: "Creative",
    members: [
      { name: "Marcia Amberlyn", role: "Head", image: "/images/marcia.jpg" },
      { name: "Taneisha Kaniel Ang", role: "Co-Head", image: "/images/taneisha.jpg" },
      { name: "Sarah Juliette Sie Tjandra", role: "Member", image: "/images/sarah.jpg" },
      { name: "Gwynne Calia Tan", role: "Member", image: "/images/gwynne.jpg" },
      { name: "Lauryn Suganda", role: "Member", image: "/images/lauryn.jpg" },
      { name: "Andrea Aiko Annabelle", role: "Member", image: "/images/andrea.jpg" },
      { name: "Malika Shafira Ricko", role: "Member", image: "/images/malika.jpg" },
      { name: "Cresentia Kelyn", role: "Member", image: "/images/cresentia.jpg" },
      { name: "Patricia Renata Santana", role: "Member", image: "/images/patricia.jpg" },
      { name: "Stevanie Elaine Suwardi", role: "Member", image: "/images/stevanie.jpg" },
      { name: "Nathania Olivia Setiawan", role: "Member", image: "/images/nathania.jpg" },
      { name: "Celine Valerie", role: "Member", image: "/images/celine.jpg" },
      { name: "Naureen Aisha Rinaldi", role: "Member", image: "/images/naureen.jpg" },
    ],
  },
  {
    name: "Academics",
    members: [
      { name: "Alliyah Paelongan", role: "Head", image: "/images/alliyah.jpg" },
      { name: "Franzeska Dominique Gresia Srikandi", role: "Co-Head", image: "/images/franzeska.jpg" },
      { name: "Vanessa Priyono", role: "Member", image: "/images/vanessa.jpg" },
      { name: "Bianca Hendrata", role: "Member", image: "/images/bianca.jpg" },
      { name: "Nadeline Sutandjati", role: "Member", image: "/images/nadeline.jpg" },
      { name: "Elizabeth Michelle Tanuwijaya", role: "Member", image: "/images/elizabeth.jpg" },
      { name: "Kenneth Adrian Sudjono", role: "Member", image: "/images/kenneth.jpg" },
      { name: "Regina Sayo Randa Nirmala", role: "Member", image: "/images/regina.jpg" },
      { name: "Darren Harold Tjandra", role: "Member", image: "/images/darren.jpg" },
      { name: "Syalomita Annabelle Aditya", role: "Member", image: "/images/syalomita.jpg" },
      { name: "Qur'ane Chelseameida Sofia", role: "Member", image: "/images/qur'ane.jpg" },
      { name: "Rayyan Othman Haniyoto", role: "Member", image: "/images/rayyan.jpg" },
    ],
  },
  {
    name: "Media & Communications",
    members: [
      { name: "Belinda Ariella Hou", role: "Head", image: "/images/belinda.jpg" },
      { name: "Grace Thalia Avalee", role: "Member", image: "/images/grace.jpg" },
      { name: "Jessica Colleen Indradjajae", role: "Member", image: "/images/jessica.jpg" },
      { name: "Elizabeth Sarah Albina Fernandez Lamury", role: "Member", image: "/images/elizaebeth.jpg" },
      { name: "Nadine Tanu Utomo", role: "Member", image: "/images/nadine.jpg" },
      { name: "Faira Raissa Atheefa", role: "Member", image: "/images/faira.jpg" },
      { name: "Chen Zhi Xuan (Emilia)", role: "Member", image: "/images/chen.jpg" },
      { name: "Louise Tiffany Hartanto", role: "Member", image: "/images/louise.jpg" },
    ],
  },
  {
    name: "Events",
    members: [
      { name: "Priscila Langit Kuncoro", role: "Head", image: "/images/priscila.jpg" },
      { name: "Leonetta Jocelyn Akimi", role: "Member", image: "/images/leonetta.jpg" },
      { name: "Kezia Aurelia Wijaya", role: "Member", image: "/images/kezia.jpg" },
      { name: "Josevin Anastasya Tanuwijaya", role: "Member", image: "/images/josevin.jpg" },
      { name: "Fiona Michelle Setiawan", role: "Member", image: "/images/fiona.jpg" },
      { name: "Irene Huelva Yang", role: "Member", image: "/images/irene.jpg" },
      { name: "Leticia Mary Gunawan", role: "Member", image: "/images/leticia.jpg" },
    ],
  },
  {
    name: "Fundraising",
    members: [
      { name: "Kristy Helgarani Simangunsong", role: "Head", image: "/images/kristy.jpg" },
      { name: "Charlene Angel", role: "Member", image: "/images/charlene.jpg" },
      { name: "Eugenia Keiko Wijaya", role: "Member", image: "/images/eugenia.jpg" },
      { name: "Ravel Dakari Nararya", role: "Member", image: "/images/ravel.jpg" },
      { name: "Nikita Susanto", role: "Member", image: "/images/nikita.jpg" },
    ],
  },
  {
    name: "Technology",
    members: [
      { name: "Ainiya Faida Haura", role: "Member", image: "/images/ainiya.jpg" },
      { name: "Avenessha Maria", role: "Member", image: "/images/avenessha.jpg" },
    ],
  },
];

function MemberCard({ member }: { member: Member }) {
  const isFoundingLeader =
    member.role === "Founder" || member.role === "Co-Founder";

  return (
    <article
      className={
        isFoundingLeader
          ? "yf-member-card yf-member-card--founder"
          : "yf-member-card"
      }
      style={
        isFoundingLeader
          ? { borderTop: "3px solid #c5a15b" }
          : undefined
      }
    >
      <div className="yf-member-photo">
        <img src={member.image} alt={member.name} loading="lazy" />
      </div>

      <div className="yf-member-info">
        {isFoundingLeader && (
          <span
            style={{
              display: "inline-block",
              marginBottom: "9px",
              padding: "5px 11px",
              border: "1px solid rgba(197, 161, 91, 0.45)",
              borderRadius: "30px",
              background: "rgba(197, 161, 91, 0.12)",
              color: "#98743b",
              fontSize: "9px",
              fontWeight: 800,
              letterSpacing: "1.4px",
              lineHeight: 1.4,
              textTransform: "uppercase",
            }}
          >
            {member.role}
          </span>
        )}

        <h3>{member.name}</h3>
        <p>{member.role}</p>
      </div>
    </article>
  );
}

function MemberSwipe({ members }: { members: Member[] }) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const touchStart = React.useRef<number | null>(null);

  if (members.length === 0) return null;

  const move = (direction: number) => {
    setActiveIndex(
      (current) =>
        (current + direction + members.length) % members.length
    );
  };

  const handleTouchEnd = (endX: number) => {
    if (touchStart.current === null) return;

    const distance = touchStart.current - endX;

    if (Math.abs(distance) > 45) {
      move(distance > 0 ? 1 : -1);
    }

    touchStart.current = null;
  };

  return (
    <div className="yf-members-swipe-area">
      <div
        className="yf-member-slider"
        onTouchStart={(event) => {
          touchStart.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) =>
          handleTouchEnd(event.changedTouches[0].clientX)
        }
        onTouchCancel={() => {
          touchStart.current = null;
        }}
      >
        <div className="yf-member-slide" key={activeIndex}>
          <MemberCard member={members[activeIndex]} />
        </div>
      </div>

      {members.length > 1 && (
        <div className="yf-member-swipe-footer">
          <span className="yf-member-counter">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(members.length).padStart(2, "0")}
          </span>

          <div className="yf-member-dots">
            {members.map((member, index) => (
              <button
                key={member.name}
                type="button"
                className={index === activeIndex ? "active" : ""}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${member.name}`}
              />
            ))}
          </div>

          <span className="yf-swipe-hint">Swipe to explore</span>
        </div>
      )}
    </div>
  );
}

function DivisionSection({
  division,
  index,
}: {
  division: Division;
  index: number;
}) {
  const leaders = division.members.filter(
    (member) =>
      member.role === "Head" || member.role === "Co-Head"
  );

  const members = division.members.filter(
    (member) =>
      member.role !== "Head" && member.role !== "Co-Head"
  );

  return (
    <section
      className="yf-division"
      aria-labelledby={`division-${index}`}
    >
      <div className="yf-division-title">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <h3 id={`division-${index}`}>{division.name}</h3>
      </div>

      {leaders.length > 0 && (
        <div className="yf-division-leaders">
          {leaders.map((leader) => (
            <MemberCard key={leader.name} member={leader} />
          ))}
        </div>
      )}

      {members.length > 0 && (
        <div className="yf-division-members">
          {leaders.length > 0 && (
            <p className="yf-members-label">Our Members</p>
          )}

          <MemberSwipe members={members} />
        </div>
      )}
    </section>
  );
}

function Team() {
  return (
    <main className="yf-team-page">
      <header className="yf-team-heading">
        <p
          style={{
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            margin: "0 0 12px",
          }}
        >
          YOUTHFUNDED · OUR TEAMS
        </p>

        <h1>Meet The Crew</h1>
      </header>

      <div className="yf-team-content">
        <section className="yf-founder-section">
          <MemberCard member={founder} />
        </section>

        <section className="yf-overall-section">
          <div className="yf-member-grid yf-overall-grid">
            {overallHeads.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </section>

        <div className="yf-team-divisions">
          {divisions.map((division, index) => (
            <DivisionSection
              key={division.name}
              division={division}
              index={index}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default Team;
