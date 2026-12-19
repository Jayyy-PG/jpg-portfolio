export default function DeveloperHero() {
  return (
    <section className="dev-hero reveal">
      <div className="shell dev-hero__grid">
        <span className="eyebrow">JPG · Developer</span>
        <h1 className="dev-hero__title" data-parallax-y="-14">
          <span data-show="en">Web &amp;<br />desktop apps.</span>
          <span data-show="de">Web- &amp;<br />Desktop-Apps.</span>
        </h1>
        <div className="dev-hero__copy">
          <p className="lead" data-show="en">
            I study application development at WISS in Zurich. I built GlattTube on my own and worked with a team on WISS HUB, a platform for finding internships.
          </p>
          <p className="lead" data-show="de">
            An der WISS Zürich lerne ich Applikationsentwicklung. Meine Windows-App GlattTube habe ich selbst entwickelt, die Praktikumsplattform WISS HUB zusammen mit einem Team.
          </p>

          {/* One editorial line of metadata. Separators are attached to the
              end of each entry, so a wrap can never leave a lone dot at the
              start of the next line. */}
          <ul className="dev-hero__meta">
            <li>
              <span data-show="en">Application Development</span>
              <span data-show="de">Applikationsentwicklung</span>
            </li>

            <li>
              <span data-show="en">Aargau / Zurich</span>
              <span data-show="de">Aargau / Zürich</span>
            </li>
            <li className="dev-hero__meta--fun">
              <span data-show="en">∞ cans of Red Bull</span>
              <span data-show="de">∞ Dosen Red Bull</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
