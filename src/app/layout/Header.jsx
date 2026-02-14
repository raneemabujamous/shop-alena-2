import { TopAnnouncement } from './components/TopAnnouncement';
import { MainNav } from './components/MainNav';
import { BenefitsBar } from './components/BenefitsBar';

export function Header() {
  return (
    <header>
      <TopAnnouncement />
      <MainNav />
      <BenefitsBar />
    </header>
  );
}


