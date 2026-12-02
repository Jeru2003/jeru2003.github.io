import { portfolio } from "@/config/portfolio.config";

export default function ProfileCard() {
  return <div className="hero-profile">
    <div className="hero-profile-photo">
      <div className="hero-profile-mark" aria-label={`Monograma de ${portfolio.name}`}>JE<span>·</span></div>
    </div>
  </div>;
}
