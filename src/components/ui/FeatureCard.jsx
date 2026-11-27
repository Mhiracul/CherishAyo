import { ArrowRight } from "lucide-react";
export default function FeatureCard({ icon, number, title, text, action, onClick }) {
  return <article className="feature-card"><span className="feature-number">{number}</span><div className="feature-icon">{icon}</div><h3>{title}</h3><p>{text}</p><button onClick={onClick}>{action} <ArrowRight size={14}/></button></article>;
}
