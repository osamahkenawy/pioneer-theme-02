import Link from 'next/link';
import Image from 'next/image';
import SectionTitle from '../Common/SectionTitle';
import { ARTICLES } from '@/app/Data/articles';

export default function FeaturedArticles({ showAllLink = true }) {
  return (
    <section className="pb-section">
      <div className="container">
        <div className="pb-section-head pb-head-row">
          <SectionTitle SubTitle="Selected articles" Title="Know your car better" />
          {showAllLink && <Link href="/blog" className="pb-link">View all articles <i className="bi bi-arrow-right"></i></Link>}
        </div>
        <div className="pb-offer-grid">
          {ARTICLES.map((a) => (
            <article key={a.title} className="pb-offer pb-article">
              <Link href={a.href} className="pb-offer-img">
                <Image src={a.img} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" />
                <span className="pb-badge pb-badge-accent">{a.tag}</span>
              </Link>
              <div className="pb-offer-body">
                <h3><Link href={a.href}>{a.title}</Link></h3>
                <p>{a.excerpt}</p>
                <Link href={a.href} className="pb-link">Read more and book <i className="bi bi-arrow-right"></i></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
