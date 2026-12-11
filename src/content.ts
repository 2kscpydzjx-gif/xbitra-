import {
  Brain, ChartCandlestick, ChartNoAxesCombined, createLucideIcon, Crown,
  Headset, Laptop, Layers, Rocket, ShieldCheck, Star,
} from 'lucide-react'

export const navigation = [
  { href: '#o-nas', label: 'O nás' },
  { href: '#kurzy', label: 'Kurzy' },
  { href: '#mentor', label: 'Mentor' },
  { href: '#reference', label: 'Reference' },
  { href: '#faq', label: 'FAQ' },
]

export const Students = createLucideIcon('Students', [
  ['circle', { cx: '12', cy: '7', r: '3', key: 'center-head' }],
  ['circle', { cx: '4.5', cy: '9', r: '2', key: 'left-head' }],
  ['circle', { cx: '19.5', cy: '9', r: '2', key: 'right-head' }],
  ['path', { d: 'M7 20v-3a5 5 0 0 1 10 0v3ZM3.5 13.5A4 4 0 0 0 1 17v3h6m13.5-6.5A4 4 0 0 1 23 17v3h-6', key: 'bodies' }],
])

export const highlights = [
  { icon: Students, count: { value: 1200, suffix: '+' }, detail: 'studentů' },
  { icon: Star, count: { value: 4.9, suffix: '/5' }, detail: 'hodnocení' },
  { icon: Layers, count: { value: 50, suffix: '+' }, detail: 'lekcí' },
  { icon: Headset, title: 'Živá podpora', detail: 'od týmu i mentora' },
]

export const reviewSamples = [
  {
    name: 'Martin K.',
    quote: 'Skvělý a profesionálně zpracovaný kurz. Konečně jsem pochopil, jak trhy fungují, a mám jasnou strategii. Určitě doporučuji každému, kdo to s tradingem myslí vážně.',
  },
  {
    name: 'Tereza M.',
    quote: 'Oceňuji hlavně praktický přístup a podporu mentora. Lekce jsou srozumitelné, přehledné a plné reálných příkladů. Díky Xbitře jsem se posunula z úplného začátečníka na jistějšího tradera.',
  },
  {
    name: 'Petr S.',
    quote: 'Výborná komunita, rychlé odpovědi na dotazy a spousta užitečných materiálů. Kurz mi dal nejen znalosti, ale i potřebnou disciplínu a jistotu v obchodování.',
  },
]

export const topics = [
  { icon: ChartNoAxesCombined, title: 'Základy tradingu', detail: 'Pochopíte, jak fungují finanční trhy, burzy a jednotlivé obchodní nástroje.' },
  { icon: ChartCandlestick, title: 'Technická analýza', detail: 'Naučíte se číst grafy, pracovat s indikátory a nacházet obchodní příležitosti.' },
  { icon: ShieldCheck, title: 'Risk management', detail: 'Naučíte se řídit riziko, chránit svůj kapitál a vyhodnocovat obchodní rozhodnutí.' },
  { icon: Brain, title: 'Psychologie obchodování', detail: 'Vybudujete si správné myšlení a disciplínu a naučíte se zvládat emoce při obchodování.' },
]

export const steps = [
  { icon: Laptop, title: 'Registrace', detail: 'Vyberete si studijní plán podle svých zkušeností a cílů.' },
  { icon: Layers, title: 'Studium lekcí', detail: 'Projdete si přehledně zpracované videolekce, materiály a praktické příklady.' },
  { icon: ChartNoAxesCombined, title: 'Praxe a mentoring', detail: 'Vyzkoušíte si postupy na příkladech. Vybrané plány zahrnují i mentoring.' },
]

export const benefits = [
  'Komplexní a srozumitelný vzdělávací program',
  'Praktický přístup zaměřený na reálný trading',
  'Podpora mentora',
  'Komunita traderů',
  'Výuka vlastním tempem',
  'Vhodné pro začátečníky i pokročilé',
]

export const plans = [
  {
    id: 'start',
    icon: Rocket,
    title: 'Start',
    description: 'Ideální pro začátečníky, kteří chtějí poznat základy tradingu.',
    features: ['Přístup k základním lekcím', 'Základy tradingu a práce s platformou', 'Praktické příklady a cvičení'],
    price: '2 490 Kč',
    featured: false,
  },
  {
    id: 'pokrocily',
    icon: Layers,
    title: 'Pokročilý',
    description: 'Komplexní vzdělávání s větší podporou.',
    features: ['Vše z plánu Start', 'Technická analýza a strategie', 'Risk management a psychologie', 'Přístup do komunitní skupiny'],
    price: '4 990 Kč',
    featured: true,
  },
  {
    id: 'mentoring',
    icon: Crown,
    title: 'Mentoring',
    description: 'Podpora a individuální vedení pro vážné tradery.',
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
  { question: 'Mohu plán později změnit nebo upgradovat?', answer: 'Možnosti změny plánu upřesníme po schválení podmínek registrace.' },
]
