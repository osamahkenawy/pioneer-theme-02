import SectionTitle from '../Common/SectionTitle';

export default function Steps({ subTitle, title, steps, gray = true }) {
  return (
    <section className={`pb-section ${gray ? 'pb-section-gray' : ''}`}>
      <div className="container">
        <div className="pb-section-head text-center">
          <SectionTitle SubTitle={subTitle} Title={title} />
        </div>
        <div className="pb-how-grid pb-how-3">
          {steps.map((s, i) => (
            <div key={s.title} className="pb-how">
              <span className="pb-how-no">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
