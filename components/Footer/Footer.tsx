import { contact, site } from '@/content/site';
import { BrandPattern } from '../BrandPattern';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { LocalTime } from './LocalTime';
import styles from './Footer.module.css';

/** Contact call to action, socials and the local time, then the brand band. On every page. */
export function Footer() {
  const socials = site.socials.filter((social) => social.href);

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.main}`}>
        <div className={styles.cta}>
          <h2 className={styles.heading}>{contact.heading}</h2>
          <p className={styles.body}>{contact.body}</p>
          <div className={styles.actions}>
            <Button href={`mailto:${site.email}`}>{contact.action}</Button>
            {contact.availability && (
              <p className={styles.availability}>
                <span className={styles.dot} aria-hidden="true" />
                {contact.availability}
              </p>
            )}
          </div>
        </div>
        <div className={styles.meta}>
          <ul className={styles.socials} aria-label="Social profiles">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className={styles.social}
                  aria-label={social.label}
                  title={social.label}
                >
                  <Icon name={social.icon} size={20} />
                </a>
              </li>
            ))}
          </ul>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
      <div className={styles.time}>
        <LocalTime timeZone={site.timeZone.id} place={site.timeZone.label} />
      </div>
      <div className={styles.band}>
        <BrandPattern pattern="band" />
      </div>
    </footer>
  );
}
