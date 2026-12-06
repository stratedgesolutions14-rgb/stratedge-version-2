import { ContactHero } from "@/app/contact/_components/ContactHero";
import { ContactSection } from "@/app/contact/_components/ContactSection";
import {
  getContactHero,
  getContactMetadata,
  getContactTopics,
} from "@/app/contact/_services/contact.service";
import "@/app/contact/_styles/contact.css";

export const metadata = getContactMetadata();

export default function ContactPage() {
  return (
    <div className="ct">
      <ContactHero content={getContactHero()} />
      <ContactSection topics={getContactTopics()} />
    </div>
  );
}
