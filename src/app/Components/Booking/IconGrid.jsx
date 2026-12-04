import SectionTitle from '../Common/SectionTitle';

/* A titled grid of icon + title + text cards. */
export default function IconGrid({ subTitle, title, intro, items, cols = 3, gray = false }) {
  return (
    <section className={`pb-section ${gray ? 'pb-section-gray' : ''}`}>
      <div className="container">
        <div className="pb-section-head text-center">
          <SectionTitle SubTitle={subTitle} Title={title} />
          {intro && <p>{intro}</p>}
        </div>
        <div className={`pb-icon-grid pb-cols-${cols}`}>
          {items.map((it) => (
            <div key={it.title || it.label} className="pb-icon-card">
              <span className="pb-stage-icon"><i className={`bi ${it.icon}`}></i></span>
              <div>
                <h3>{it.title || it.label}</h3>
                {it.text && <p>{it.text}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
