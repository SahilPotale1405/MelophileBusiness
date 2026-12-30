
import "./Teachers.css";

const teachers = [
  {
    number: "01",
    initial: "P",
    name: "Pankaj Joshi",
    role: "Guitarist & Instructor",
    instrument: "GUITAR",
    text: "Pankaj Joshi began his musical journey in 2014 and has been performing professionally since 2016. Having trained over 2,000 students worldwide, he combines technical expertise with a passion for teaching, helping aspiring guitarists develop their technique, confidence and musicality.",
    journey: "2014",
    students: "2,000+",
  },
  {
    number: "02",
    initial: "S",
    name: "Shubham Salvi",
    role: "Pianist & Instructor",
    instrument: "PIANO",
    text: "Dedicated to music since 2012, Shubham Salvi brings extensive experience as a professional performer and educator. Having trained over 1,000 students globally, he focuses on developing strong piano skills, musical understanding, confidence and creativity through structured and engaging lessons.",
    journey: "2012",
    students: "1,000+",
  },
];

function Teachers() {
  return (
    <section className="teachers-section" id="teachers">
      <div className="teachers-container">

        <div className="teachers-heading">
          <p className="teachers-eyebrow">MEET YOUR TEACHERS</p>

          <h2>
            Guided by passion.
            <br />
            <em>Inspired by music.</em>
          </h2>

          <p className="teachers-intro">
            Learn from experienced musicians who believe in
            building confidence, creativity and a lasting
            connection with music.
          </p>
        </div>

        <div className="teachers-grid">
          {teachers.map((teacher) => (
            <article className="teacher-card" key={teacher.name}>

              <div className="teacher-top">
                <span className="teacher-number">
                  {teacher.number}
                </span>

                <span className="teacher-instrument">
                  {teacher.instrument}
                </span>
              </div>

              <div className="teacher-identity">
                <div className="teacher-initial">
                  {teacher.initial}
                </div>

                <div>
                  <p className="teacher-role">
                    {teacher.role}
                  </p>

                  <h3>{teacher.name}</h3>
                </div>
              </div>

              <div className="teacher-divider" />

              <p className="teacher-text">
                {teacher.text}
              </p>

              <div className="teacher-stats">
                <div className="teacher-stat">
                  <span>Musical journey</span>
                  <strong>Since {teacher.journey}</strong>
                </div>

                <div className="teacher-stat">
                  <span>Students trained</span>
                  <strong>{teacher.students}</strong>
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Teachers;
