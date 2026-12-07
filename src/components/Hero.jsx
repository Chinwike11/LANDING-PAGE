import { useState } from "react";

const activities = ["Running", "Walking", "Cycling", "Hiking", "Yoga"];
const avatars = ["#e8d9cc", "#d9c3b3", "#c9b2a2"];

export default function Hero() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section className="hero" id="home">
      <div className="hero__copy">
        <h1>No Excuses Just Progress</h1>
        <p>
          FITabs is a fitness and lifestyle brand committed to building 
          stronger bodies, healthier minds, and disciplined lifestyles. 
          We inspire people to move better, live healthier, 
          and become stronger versions of themselves.
        </p>
        <button className="play">
          <span className="play__icon" aria-hidden="true">▶</span>
          <span className="play__label">START YOUR JOURNEY</span>
        </button>
        <div className="proof">
          <div className="proof__avatars" aria-hidden="true">
            {avatars.map((c, i) => (
              <img key={i} src={`/avatar${i + 1}.jpg`} alt="" />
            ))}
          </div>
          <strong>Strength. Discipline. Transformation.</strong>
        </div>
      </div>

      <div className="hero__stage">
        {imgOk && (
          <img
            src="/athlete.png"
            alt="Runner mid-stride"
            onError={() => setImgOk(false)}
          />
        )}
        {!imgOk && <p className="hero__hint">Add a cut-out photo at public/athlete.png</p>}
      </div>

      <ul className="rail" aria-label="Activities">
        {activities.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </section>
  );
}
