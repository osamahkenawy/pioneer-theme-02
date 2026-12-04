import Image from "next/image";
import Link from "next/link";
import { SERVICE_CATEGORIES } from "@/app/Data/serviceMenu";
import { HOURS, SOCIAL } from "@/app/Data/site";

const Footer1 = () => {
    return (
        <footer className="cs_footer cs_style_1 cs_bg_filed cs_heading_bg" data-src="assets/img/footer_bg.jpg">
        <div className="container">
          <div className="cs_footer_newsletter cs_style_1">
            <div className="cs_footer_newsletter_left cs_accent_bg cs_center">
            <Image src="/assets/img/pioneer_logo_white_colors.png" alt="Pioneer Logo" width={225} height={65}   />
            </div>
            <div className="cs_footer_newsletter_right">
              <h3 className="cs_fs_24 cs_semibold cs_white_color mb-0">Subscribe now to get latest updates</h3>
              <form action="#" className="cs_footer_newsletter_form">
                <input type="text" placeholder="Enter Your Email" />
                <button className="cs_btn cs_style_1">
                  <span>Subscribe</span>
                </button>
              </form>
            </div>
          </div>
        </div>
        <div className="cs_main_footer cs_white_color">
          <div className="container">
            <div className="cs_footer_row">
              <div className="cs_footer_col">
                <div className="cs_footer_widget">
                  <h2 className="cs_footer_widget_title cs_fs_24 cs_semibold cs_white_color cs_mb_10">About</h2>
                  <div className="cs_footer_widget_seperator">
                    <span className="cs_accent_bg"></span>
                    <span className="cs_white_bg"></span>
                    <span className="cs_white_bg"></span>
                  </div>
                  <div className="cs_text_widget">
                    <p>Pioneer Car Service Center: multi-brand servicing and repairs for private cars and corporate fleets in Abu Dhabi, Dubai, Sharjah and Al Ain.</p>
                  </div>
                  <div className="cs_social_btns cs_style_1">
                    {SOCIAL.map((x) => (
                      <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer" className="cs_social_btn cs_center" aria-label={x.label}>
                        <i className={`bi ${x.icon}`}></i>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="cs_footer_col">
                <div className="cs_footer_widget">
                  <h2 className="cs_footer_widget_title cs_fs_24 cs_semibold cs_white_color cs_mb_10">Services</h2>
                  <div className="cs_footer_widget_seperator">
                    <span className="cs_accent_bg"></span>
                    <span className="cs_white_bg"></span>
                    <span className="cs_white_bg"></span>
                  </div>
                  <ul className="cs_footer_menu">
                    {SERVICE_CATEGORIES.slice(0, 6).map((c) => (
                      <li key={c.slug}><Link href={`/services/${c.slug}`}>{c.title}</Link></li>
                    ))}
                    <li><Link href="/services">All services</Link></li>
                    <li><Link href="/service-contracts">Service Contract</Link></li>
                    <li><Link href="/extended-warranty">Extended Warranty</Link></li>
                    <li><Link href="/fleet-management">Fleet Management</Link></li>
                    <li><Link href="/offers">Offers</Link></li>
                    <li><Link href="/locations">Locations</Link></li>
                  </ul>
                </div>
              </div>
              <div className="cs_footer_col">
                <div className="cs_footer_widget">
                  <h2 className="cs_footer_widget_title cs_fs_24 cs_semibold cs_white_color cs_mb_10">Contact Us</h2>
                  <div className="cs_footer_widget_seperator">
                    <span className="cs_accent_bg"></span>
                    <span className="cs_white_bg"></span>
                    <span className="cs_white_bg"></span>
                  </div>
                  <ul className="cs_footer_contact_list cs_mp_0">
                    <li>
                    <i className="bi bi-geo-alt-fill"></i>
                      Sharjah, Dubai, Abu Dhabi, Al Ain - UAE
                    </li>
                    <li>
                    <i className="bi bi-telephone-fill"></i>
                      <a href="tel:80077799">80077799</a>
                    </li>
                    <li>
                    <i className="bi bi-envelope-fill"></i>
                      <a href="mailto:info@pioneeruae.com">info@pioneeruae.com</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="cs_footer_col">
                <div className="cs_footer_widget">
                  <h2 className="cs_footer_widget_title cs_fs_24 cs_semibold cs_white_color cs_mb_10">Working Hours:</h2>
                  <div className="cs_footer_widget_seperator">
                    <span className="cs_accent_bg"></span>
                    <span className="cs_white_bg"></span>
                    <span className="cs_white_bg"></span>
                  </div>
                  <ul className="cs_working_hours">
                    {HOURS.map((h) => (
                      <li key={h.days}>
                        <span>{h.days}</span>
                        <span>{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cs_footer_bottom cs_white_color">
          <div className="container">
            <div className="cs_footer_bottom_in">
              <div className="cs_footer_copyright">
                Copyright © 2026 <Link href="/">Pioneer UAE</Link>. All Rights Reserved.
              </div>
              <div className="pb-footer-legal">
                <Link href="/terms">Terms &amp; Conditions</Link>
                <Link href="/privacy">Privacy</Link>
                <Link href="/cookie-policy">Cookie policy</Link>
              </div>
              <div>
              <Image src="/assets/img/payment_card.svg" alt="img" width={191} height={20}   />
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
};

export default Footer1;