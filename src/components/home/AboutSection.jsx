const stages = [
  {
    num: '01',
    label: { en: 'Print & media design', de: 'Print- und Mediengestaltung' },
    body: {
      en: 'I designed flyers, posters and business cards in InDesign and prepared images for print in Photoshop.',
      de: 'Ich gestaltete Flyer, Plakate und Visitenkarten in InDesign und bereitete Bilder in Photoshop für den Druck vor.',
    },
  },
  {
    num: '02',
    label: { en: 'Photography', de: 'Fotografie' },
    body: {
      en: 'I photograph motorsport, nature and portraits. Editing in Lightroom and Photoshop has taught me how much a small change in framing can do.',
      de: 'Ich fotografiere Motorsport, Natur und Porträts. Beim Bearbeiten in Lightroom und Photoshop sehe ich, wie stark schon ein kleiner Bildausschnitt die Wirkung verändert.',
    },
  },
  {
    num: '03',
    label: { en: 'Application development', de: 'Applikationsentwicklung' },
    body: {
      en: 'I’m in my second year at WISS Zurich, training for the Informatiker EFZ qualification in application development. I build web and desktop apps alongside my studies.',
      de: 'An der WISS Zürich bin ich im zweiten Ausbildungsjahr zum Informatiker EFZ in der Fachrichtung Applikationsentwicklung. Daneben entwickle ich Web- und Desktop-Apps.',
    },
  },
];

export default function AboutSection() {
  return (
    <section className="section section--about work-section reveal" id="about">
      <div className="shell section__grid work-grid">
        <div className="section__num">02 / 04</div>
        <div className="work-heading" data-parallax-y="-10">
          <h2 className="section__title">
            <span data-show="en">From print to software</span>
            <span data-show="de">Von Print zu Software</span>
          </h2>
        </div>

        <div className="work-panel">
          <p className="work-statement" data-show="en">
I learned about visual hierarchy in print. Now I use it to decide which information belongs front and centre in an app.
          </p>
          <p className="work-statement" data-show="de">
Im Printbereich habe ich gelernt, den Blick mit Schrift und Abständen zu lenken. Heute nutze ich das, um wichtige Funktionen in einer App sichtbar zu machen.
          </p>

          <ol className="path">
            {stages.map((stage) => (
              <li className="path__stage" key={stage.num}>
                <span className="path__num">{stage.num}</span>
                <h3 className="path__label">
                  <span data-show="en">{stage.label.en}</span>
                  <span data-show="de">{stage.label.de}</span>
                </h3>
                <p className="path__body">
                  <span data-show="en">{stage.body.en}</span>
                  <span data-show="de">{stage.body.de}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
