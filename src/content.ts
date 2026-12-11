import {
  Brain, ChartCandlestick, ChartNoAxesCombined, Crown, GraduationCap,
  Headset, Laptop, Layers, Rocket, ShieldCheck, UsersRound,
} from 'lucide-react'

export const navigation = [
  { href: '#o-nas', label: 'O nás' },
  { href: '#kurzy', label: 'Kurzy' },
  { href: '#mentor', label: 'Mentor' },
  { href: '#reference', label: 'Reference' },
  { href: '#faq', label: 'FAQ' },
]

export const highlights = [
  { icon: GraduationCap, title: 'Praktické lekce', detail: 'Od teorie k příkladům' },
  { icon: UsersRound, title: 'Komunita', detail: 'Prostor pro společné učení' },
  { icon: Layers, title: 'Studijní plány', detail: 'Pro různé úrovně zkušeností' },
  { icon: Headset, title: 'Podpora', detail: 'Podle zvoleného plánu' },
]

export const topics = [
  { icon: ChartNoAxesCombined, title: 'Základy tradingu', detail: 'Pochopíte, jak fungují finanční trhy, burzy a jednotlivé obchodní nástroje.' },
  { icon: ChartCandlestick, title: 'Technická analýza', detail: 'Naučíte se číst grafy, pracovat s indikátory a vyhodnocovat obchodní situace.' },
  { icon: ShieldCheck, title: 'Řízení rizika', detail: 'Zjistíte, jak nastavit velikost pozice, omezovat ztráty a chránit svůj kapitál.' },
  { icon: Brain, title: 'Psychologie obchodování', detail: 'Prozkoumáte, jak emoce ovlivňují rozhodování a jak si budovat obchodní disciplínu.' },
]

export const steps = [
  { icon: Laptop, title: 'Registrace', detail: 'Vyberete si studijní plán podle svých zkušeností a cílů.' },
  { icon: Layers, title: 'Studium lekcí', detail: 'Projdete videolekce, studijní materiály a praktické příklady vlastním tempem.' },
  { icon: ChartNoAxesCombined, title: 'Praxe a mentoring', detail: 'Vyzkoušíte si postupy na příkladech. Vybrané plány zahrnují i mentoring.' },
]

export const benefits = [
  'Srozumitelný vzdělávací program',
  'Praktické příklady z finančních trhů',
  'Důraz na řízení rizika a disciplínu',
  'Prostor pro dotazy a sdílení zkušeností',
  'Výuka vlastním tempem',
  'Obsah pro začátečníky i pokročilé',
]

export const plans = [
  {
    id: 'start',
    icon: Rocket,
    title: 'Start',
    description: 'Pro začátečníky, kteří se chtějí zorientovat ve světě tradingu.',
    features: ['Přístup k základním lekcím', 'Základy tradingu a práce s platformou', 'Praktické příklady a cvičení'],
    price: '2 490 Kč',
    featured: false,
  },
  {
    id: 'pokrocily',
    icon: Layers,
    title: 'Pokročilý',
    description: 'Pro ty, kteří chtějí rozvíjet vlastní obchodní postup.',
    features: ['Vše z plánu Start', 'Technická analýza a strategie', 'Řízení rizika a psychologie', 'Přístup do komunitní skupiny'],
    price: '4 990 Kč',
    featured: true,
  },
  {
    id: 'mentoring',
    icon: Crown,
    title: 'Mentoring',
    description: 'Pro účastníky, kteří mají zájem o individuální vedení.',
    features: ['Vše z plánu Pokročilý', 'Skupinová setkání s mentorem', 'Možnost individuální konzultace', 'Rozbor obchodních rozhodnutí'],
    price: '9 990 Kč',
    featured: false,
  },
]

export type Plan = (typeof plans)[number]

export const faqs = [
  { question: 'Je kurz vhodný i pro úplné začátečníky?', answer: 'Ano. Plán Start začíná fungováním finančních trhů, základními pojmy a orientací v obchodní platformě.' },
  { question: 'Jak dlouho mám přístup do kurzu?', answer: 'Délka přístupu bude uvedena u každého plánu po schválení podmínek.' },
  { question: 'Potřebuji k tradingu velký kapitál?', answer: 'Cvičení můžete absolvovat na demo účtu. Pokud později přejdete na reálný účet, počítejte s rizikem ztráty kapitálu.' },
  { question: 'Jak probíhá podpora a mentoring?', answer: 'Návrh plánu Mentoring zahrnuje skupinová setkání a možnost individuální konzultace. Termíny a rozsah zveřejníme před spuštěním registrace.' },
  { question: 'Mohu svůj plán později změnit?', answer: 'Možnosti změny plánu upřesníme po schválení podmínek registrace.' },
]
