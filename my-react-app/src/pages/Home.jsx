const SKILLS = [
  { group: 'Programming', items: ['Java', 'Python', 'HTML', 'CSS'] },
  { group: 'Design', items: ['Figma', 'Website Design', 'UI Layout'] },
  { group: 'Tools', items: ['Microsoft Excel'] },
  {
    group: 'Technical',
    items: ['Hardware Troubleshooting', 'Software Troubleshooting', 'Computer Services'],
  },
  { group: 'Personal', items: ['Fast Learner', 'Problem Solving'] },
];

export default function Home() {
  return (
    <div className="container resume">
      <section className="resume__section resume__intro">
        <h2>About Me</h2>
        <p>
          I'm a fast learner who picks up new tools and technologies quickly. I can troubleshoot
          both hardware and software problems, and I already have experience in computer services,
          CSS, and designing websites using Figma. I'm always looking for ways to improve my
          skills and build useful, well-designed projects.
        </p>
      </section>

      <section className="resume__section">
        <h2>Skills</h2>
        <div className="skill-groups">
          {SKILLS.map(({ group, items }) => (
            <div key={group} className="skill-group">
              <h3>{group}</h3>
              <div>
                {items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="resume__section">
        <h2>Experience</h2>
        <ul>
          <li>Computer services: hardware and software troubleshooting.</li>
          <li>Website design using Figma.</li>
          <li>Styling web pages with HTML and CSS.</li>
          <li>Programming in Java and Python.</li>
        </ul>
      </section>

      <section className="resume__section">
        <h2>Education</h2>
        <p>
          <strong>Asia Pacific College</strong>
          <br />
          Current school
        </p>
      </section>

      <section className="resume__section">
        <h2>Contact</h2>
        <ul className="contact-list">
          <li>
            <strong>Email:</strong>{' '}
            <a href="mailto:ztdesoloc@student.apc.edu.ph">ztdesoloc@student.apc.edu.ph</a>
          </li>
          <li>
            <strong>Phone:</strong> <a href="tel:+639756368984">0975 636 8984</a>
          </li>
        </ul>
      </section>
    </div>
  );
}