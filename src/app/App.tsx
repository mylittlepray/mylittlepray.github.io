import { useState } from "react";
import { ThemeSwitch } from "../shared/ui/ThemeSwitch";
import { profile } from "./profile";

export function App() {
  const [avatarFailed, setAvatarFailed] = useState(false);
  return (
    <main className="profile">
      <header className="identity">
        <div className="avatar" aria-hidden="true">
          {avatarFailed ? (
            "m"
          ) : (
            <img
              src={profile.avatar}
              width="80"
              height="80"
              alt=""
              onError={() => setAvatarFailed(true)}
            />
          )}
        </div>
        <div>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
        </div>
      </header>
      <p className="about">{profile.about}</p>
      <ul className="badges" aria-label="Технологии">
        {profile.technologies.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
      <section className="contacts" aria-label="Контакты">
        <div className="social">
          {profile.social.map((contact) => (
            <a key={contact.label} href={contact.url}>
              <span className="contact-label">
                {contact.label}
                <span aria-hidden="true">↗</span>
              </span>
              <span className="handle">{contact.handle}</span>
            </a>
          ))}
        </div>
        <div className="emails">
          {profile.emails.map((email) => (
            <a key={email} href={`mailto:${email}`}>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <rect x="2" y="4.5" width="16" height="11" rx="2" />
                <path d="m3 6 7 5 7-5" />
              </svg>
              {email}
            </a>
          ))}
        </div>
      </section>
      <footer>
        <small>
          © {new Date().getFullYear()} {profile.name}
        </small>
        <ThemeSwitch />
      </footer>
    </main>
  );
}
