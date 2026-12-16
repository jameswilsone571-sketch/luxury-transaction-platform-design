"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  Activity,
  Archive,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  CalendarDays,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Clock3,
  FileCheck2,
  FileText,
  FolderOpen,
  Handshake,
  Image as ImageIcon,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Mail,
  MapPin,
  Menu,
  PackageCheck,
  Plus,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Truck,
  Upload,
  UserRound,
  UsersRound,
  WalletCards,
  X,
  type LucideIcon,
} from "lucide-react";

type Transaction = {
  id: string;
  ref: string;
  title: string;
  description: string;
  category: string;
  value: number;
  buyer: string;
  buyerEmail: string;
  seller: string;
  sellerEmail: string;
  status: string;
  collection: string;
  delivery: string;
  escrow: string;
  updated: string;
  collectionDate?: string;
  deliveryDate?: string;
};

type NoticeFn = (message: string) => void;

const initialTransactions: Transaction[] = [
  {
    id: "1",
    ref: "PE-26041",
    title: "Calatrava 18k wristwatch",
    description: "Patek Philippe Calatrava, 18-carat yellow gold, circa 1990. Includes original presentation case and service papers.",
    category: "Fine watches",
    value: 18400,
    buyer: "Eleanor Ashford",
    buyerEmail: "eleanor@example.test",
    seller: "Oliver Bennett",
    sellerEmail: "oliver@example.test",
    status: "Collection scheduled",
    collection: "Scheduled",
    delivery: "Awaiting collection",
    escrow: "Awaiting buyer payment",
    updated: "Today, 10:42",
    collectionDate: "24 June 2026",
    deliveryDate: "To be arranged",
  },
  {
    id: "2",
    ref: "PE-26038",
    title: "Leica M6 rangefinder camera",
    description: "Leica M6 TTL 0.72, black finish, with 50mm Summicron lens and original leather case.",
    category: "Collectable cameras",
    value: 5850,
    buyer: "Thomas Whitmore",
    buyerEmail: "thomas@example.test",
    seller: "Harriet Clarke",
    sellerEmail: "harriet@example.test",
    status: "Awaiting seller documents",
    collection: "Not Scheduled",
    delivery: "Not Scheduled",
    escrow: "Awaiting buyer payment",
    updated: "Yesterday, 16:08",
  },
  {
    id: "3",
    ref: "PE-26032",
    title: "Limited edition landscape print",
    description: "Signed archival pigment print, edition 12/50, framed in oak with provenance documentation.",
    category: "Art & collectables",
    value: 8200,
    buyer: "Isabella Ward",
    buyerEmail: "isabella@example.test",
    seller: "Henry Shaw",
    sellerEmail: "henry@example.test",
    status: "In verification",
    collection: "Collected",
    delivery: "Awaiting coordination",
    escrow: "Funds held by independent provider",
    updated: "18 June 2026",
    collectionDate: "17 June 2026",
  },
  {
    id: "4",
    ref: "PE-26026",
    title: "Cartier Art Deco desk clock",
    description: "Cartier gilt-brass and onyx desk clock, circa 1925, presented with a recent condition report.",
    category: "Antiquities & design",
    value: 12600,
    buyer: "James Fairchild",
    buyerEmail: "james@example.test",
    seller: "Amelia Price",
    sellerEmail: "amelia@example.test",
    status: "Delivery coordination",
    collection: "Collected",
    delivery: "Scheduled",
    escrow: "Delivery coordination",
    updated: "17 June 2026",
    collectionDate: "12 June 2026",
    deliveryDate: "25 June 2026",
  },
  {
    id: "5",
    ref: "PE-26019",
    title: "Art Deco sapphire brooch",
    description: "Platinum, sapphire and diamond Art Deco brooch with independent gemmological report.",
    category: "Fine jewellery",
    value: 7450,
    buyer: "Charlotte Ellis",
    buyerEmail: "charlotte@example.test",
    seller: "Edward Hughes",
    sellerEmail: "edward@example.test",
    status: "Completed",
    collection: "Collected",
    delivery: "Delivered",
    escrow: "Coordination complete",
    updated: "11 June 2026",
    collectionDate: "04 June 2026",
    deliveryDate: "10 June 2026",
  },
];

const steps = [
  { number: "01", title: "Transaction created", text: "We establish a private transaction record and capture the agreed details, documents and next steps.", icon: ClipboardList },
  { number: "02", title: "Private invitations", text: "The buyer and seller are invited separately to view only the information relevant to their exchange.", icon: Mail },
  { number: "03", title: "Collection & verification", text: "Collection is personally coordinated, with the item's condition documented against the supplied photographs.", icon: Camera },
  { number: "04", title: "Delivery & completion", text: "Delivery is arranged and the transaction record is updated. An independent escrow provider manages its own funds process.", icon: PackageCheck },
];

const fullSteps = [
  ["Transaction setup", "A private record is created for the transaction reference, goods description, agreed value, parties, relevant documents and current status."],
  ["Separate invitations", "The administrator prepares an individual invitation for each party. Buyer and seller access is kept separate; an invitation is a visual demo in this concept."],
  ["Agreement & confirmation", "Each party can review relevant information, acknowledge documents and record an acceptance date and time in the transaction activity history."],
  ["Personal collection", "Collection date, location, seller-provided photographs, collection photographs and condition notes are recorded by the Prestige Exchange administrator."],
  ["Photo comparison", "Original photographs are reviewed alongside collection photographs. Verification comments and any further-review outcome can be recorded."],
  ["Escrow coordination", "A third-party escrow provider is responsible for holding and processing funds. Prestige Exchange records coordination information only and never holds buyer sale proceeds."],
  ["Personal delivery", "Delivery arrangements, status, notes and relevant photographs are added to the private record as the goods are personally managed to their destination."],
  ["Completion record", "The final summary brings together party confirmations, collection and delivery records, document history, escrow coordination status and completion date."],
];

const adminNav: { label: string; href: string; icon: LucideIcon; group: string }[] = [
  { label: "Dashboard", href: "/portal/admin", icon: LayoutDashboard, group: "Workspace" },
  { label: "All transactions", href: "/portal/admin/transactions", icon: ClipboardList, group: "Workspace" },
  { label: "Create transaction", href: "/portal/admin/transactions/create", icon: Plus, group: "Workspace" },
  { label: "Buyers", href: "/portal/admin/buyers", icon: UserRound, group: "People" },
  { label: "Sellers", href: "/portal/admin/sellers", icon: UsersRound, group: "People" },
  { label: "Collections", href: "/portal/admin/collections", icon: Archive, group: "Operations" },
  { label: "Deliveries", href: "/portal/admin/deliveries", icon: Truck, group: "Operations" },
  { label: "Documents", href: "/portal/admin/documents", icon: FileText, group: "Operations" },
  { label: "Photo verification", href: "/portal/admin/verification", icon: Camera, group: "Operations" },
  { label: "Escrow tracking", href: "/portal/admin/escrow", icon: CircleDollarSign, group: "Operations" },
  { label: "Notifications", href: "/portal/admin/notifications", icon: Bell, group: "Management" },
  { label: "Settings", href: "/portal/admin/settings", icon: Settings, group: "Management" },
];

const money = (amount: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(amount);

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`brand-lockup ${light ? "brand-light" : ""}`} aria-label="Prestige Exchange home">
      <span className="brand-main">PRESTIGE</span>
      <span className="brand-sub"><i />EXCHANGE<i /></span>
    </Link>
  );
}

function Button({
  children,
  variant = "primary",
  onClick,
  type = "button",
  disabled = false,
  icon: Icon,
  className = "",
}: {
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "quiet" | "danger";
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`button button-${variant} ${className}`}>
      {children}{Icon && <Icon size={16} strokeWidth={1.8} />}
    </button>
  );
}

function StatusBadge({ children }: { children: string }) {
  const status = children.toLowerCase();
  const tone = /complete|collected|delivered|accepted|matches|arranged/.test(status)
    ? "success"
    : /issue|discrepancy|review|required/.test(status)
      ? "alert"
      : /await|pending|scheduled|processing|coordination|draft/.test(status)
        ? "pending"
        : "neutral";
  return <span className={`status-badge status-${tone}`}><span />{children}</span>;
}

function Toast({ message }: { message: string }) {
  if (!message) return null;
  return <div className="toast-message" role="status"><CheckCircle2 size={17} />{message}</div>;
}

function Notice({ children, tone = "cream", icon: Icon = ShieldCheck }: { children: ReactNode; tone?: "cream" | "green" | "gold"; icon?: LucideIcon }) {
  return <div className={`notice notice-${tone}`}><Icon size={18} strokeWidth={1.7} /><div>{children}</div></div>;
}

function SectionEyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>;
}

function PublicHeader({
  isHome,
  mobileOpen,
  setMobileOpen,
}: {
  isHome: boolean;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}) {
  const links = [
    ["Home", "/"],
    ["How it works", "/how-it-works"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ];
  return (
    <header className={`site-header ${isHome ? "header-home" : ""}`}>
      <div className="site-header-inner">
        <Logo light={isHome} />
        <nav className={`primary-nav ${mobileOpen ? "nav-open" : ""}`} aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setMobileOpen(false)}>{label}</Link>)}
          <Link className="nav-login" href="/login" onClick={() => setMobileOpen(false)}>Client login <ArrowUpRight size={14} /></Link>
          <Link className="button button-gold nav-enquire" href="/contact" onClick={() => setMobileOpen(false)}>Enquire now <ArrowUpRight size={15} /></Link>
        </nav>
        <button className="mobile-nav-toggle" type="button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen}>
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

function PublicFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Logo light />
          <p>A discreet, personally managed service for high-value exchanges. Luxury Exchanged. Trust Delivered.</p>
          <span className="footer-disclaimer">Private transactions. Never a public marketplace.</span>
        </div>
        <div className="footer-links-block">
          <span className="footer-label">Explore</span>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/login">Client login</Link>
        </div>
        <div className="footer-links-block">
          <span className="footer-label">Information</span>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/cancellation">Cancellation Policy</Link>
        </div>
        <div className="footer-contact-block">
          <span className="footer-label">Speak with us</span>
          <p>Every exchange begins with a conversation.</p>
          <Link href="/contact" className="footer-contact-link">[Business email] <ArrowUpRight size={14} /></Link>
          <span>[Business telephone]</span>
          <span>[Business address]</span>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Prestige Exchange. All rights reserved.</span><span>Concept preview · Demonstration content only</span></div>
    </footer>
  );
}

function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-overlay" />
        <div className="home-hero-content page-container">
          <div className="hero-copy">
            <SectionEyebrow>Private exchange · Personal management</SectionEyebrow>
            <h1>A more assured way to exchange <em>high-value goods.</em></h1>
            <p>Prestige Exchange provides a discreet, professionally managed service connecting private buyers and sellers through carefully coordinated transactions, personal collection and delivery.</p>
            <div className="hero-actions">
              <Link href="/how-it-works" className="button button-gold">Discover how it works <ArrowRight size={16} /></Link>
              <Link href="/contact" className="hero-secondary-link">Contact Prestige Exchange <ArrowUpRight size={15} /></Link>
            </div>
            <div className="hero-assurance"><span className="assurance-mark"><ShieldCheck size={17} /></span><span>One considered journey.<br /><strong>Personally managed throughout.</strong></span></div>
          </div>
          <div className="hero-caption"><span>01 / 04</span><span>Discretion in every detail</span></div>
          <div className="hero-image-note"><span className="gold-rule" /><span>Private by design<br /><small>Luxury Exchanged. Trust Delivered.</small></span></div>
        </div>
        <div className="hero-bottom-line"><span>Independent third-party escrow</span><span>Personal collection &amp; delivery</span><span>Individually coordinated</span></div>
      </section>

      <section className="intro-section section-pad">
        <div className="page-container intro-grid">
          <div><SectionEyebrow>A considered alternative</SectionEyebrow><h2>Private transactions.<br /><em>Personal management.</em><br />Greater confidence.</h2></div>
          <div className="intro-copy"><p className="lead-copy">An important exchange deserves more than a handover.</p><p>Every Prestige Exchange transaction is individually created and professionally coordinated. Rather than listing goods publicly or bringing people together through an open marketplace, we manage the practical details with care — from the first record to personal collection and delivery.</p><Link href="/about" className="text-link">The Prestige Exchange approach <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="page-container">
          <div className="section-heading-row"><div><SectionEyebrow>Four considered stages</SectionEyebrow><h2>A clear path, <em>carefully managed.</em></h2></div><Link href="/how-it-works" className="text-link">Explore the full process <ArrowRight size={16} /></Link></div>
          <div className="process-grid">
            {steps.map(({ number, title, text, icon: Icon }) => <article className="process-card" key={number}><div className="process-card-top"><span className="step-number">{number}</span><span className="line-icon"><Icon size={21} strokeWidth={1.55} /></span></div><h3>{title}</h3><p>{text}</p><span className="process-line" /></article>)}
          </div>
        </div>
      </section>

      <section className="features-section section-pad">
        <div className="page-container features-layout">
          <div className="features-intro"><SectionEyebrow>The Prestige Exchange difference</SectionEyebrow><h2>Care in the details.<br /><em>Clarity at every step.</em></h2><p>A single point of coordination brings structure and thoughtful communication to an otherwise complex exchange.</p><Link href="/contact" className="text-link">Start a conversation <ArrowRight size={16} /></Link></div>
          <div className="feature-list">
            {[
              [Handshake, "Privately managed transactions", "Each exchange is established individually and coordinated around the people involved."],
              [Truck, "Personal collection & delivery", "The goods are personally managed through planned collection and considered delivery."],
              [FileCheck2, "Documented transaction journey", "Relevant agreements, updates and condition records are brought together in one private place."],
              [WalletCards, "Independent third-party escrow", "An independent provider manages funds. Prestige Exchange does not hold buyer sale proceeds."],
            ].map(([Icon, title, text], i) => {
              const FeatureIcon = Icon as LucideIcon;
              return <article className="feature-row" key={String(title)}><span className="feature-index">0{i + 1}</span><span className="feature-icon"><FeatureIcon size={22} strokeWidth={1.55} /></span><div><h3>{title as string}</h3><p>{text as string}</p></div><ArrowUpRight className="feature-arrow" size={17} /></article>;
            })}
          </div>
        </div>
      </section>

      <section className="statement-section">
        <div className="statement-orbit statement-orbit-one" /><div className="statement-orbit statement-orbit-two" />
        <div className="page-container statement-inner"><SectionEyebrow>Our guiding principle</SectionEyebrow><h2>Discretion is not an extra.<br /><em>It’s part of the service.</em></h2><p>Every exchange is individually managed, with communication, documentation and coordination designed around the people involved in the transaction.</p><Link href="/about" className="button button-gold">Our service approach <ArrowRight size={16} /></Link></div>
        <div className="statement-side-note">Private by design<br />Personally considered</div>
      </section>

      <section className="closing-cta section-pad"><div className="page-container closing-cta-inner"><div><SectionEyebrow>A more personal exchange</SectionEyebrow><h2>Ready to begin with<br /><em>a conversation?</em></h2></div><div className="closing-actions"><p>We would be pleased to understand what matters to you and explain how the service may help.</p><div><Link href="/contact" className="button button-primary">Contact us <ArrowRight size={16} /></Link><Link href="/login" className="button button-outline">Client login <ArrowUpRight size={15} /></Link></div></div></div></section>
    </>
  );
}

function PageIntro({ kicker, title, children }: { kicker: string; title: ReactNode; children?: ReactNode }) {
  return <section className="page-intro"><div className="page-container page-intro-inner"><SectionEyebrow>{kicker}</SectionEyebrow><h1>{title}</h1>{children && <div className="page-intro-text">{children}</div>}</div></section>;
}

function HowItWorksPage({ notify }: { notify: NoticeFn }) {
  const timelineImages = ["/images/prestige-hero.jpg", "/images/collection-watch.jpg"];
  return (
    <>
      <PageIntro kicker="A private, considered process" title={<>A clear journey,<br /><em>personally managed.</em></>}><p>From the first transaction record to final delivery, each stage is coordinated with care and documented in a private client experience.</p></PageIntro>
      <section className="timeline-section section-pad"><div className="page-container timeline-container">
        <div className="timeline-rail" aria-hidden="true" />
        {fullSteps.map(([title, text], i) => <article className="timeline-item" key={title}><div className="timeline-marker"><span>{String(i + 1).padStart(2, "0")}</span></div><div className="timeline-content"><div className="timeline-step-label">STAGE {String(i + 1).padStart(2, "0")}</div><h2>{title}</h2><p>{text}</p>
          {i === 0 && <div className="timeline-meta-grid"><span><small>Transaction reference</small>Private reference created</span><span><small>Goods &amp; agreed value</small>Recorded with the parties</span><span><small>Documents &amp; status</small>Organised in one record</span></div>}
          {i === 1 && <div className="invite-preview-row"><div className="invite-preview"><Mail size={18} /><span><strong>Buyer invitation</strong><small>Private link · buyer view</small></span><BadgeCheck size={17} /></div><div className="invite-preview"><Mail size={18} /><span><strong>Seller invitation</strong><small>Private link · seller view</small></span><BadgeCheck size={17} /></div></div>}
          {i === 2 && <div className="acceptance-preview"><span><CheckCircle2 size={18} />Agreement reviewed</span><span><Clock3 size={17} />Acceptance time recorded</span><span><FileCheck2 size={18} />Document acknowledgement</span></div>}
          {i === 3 && <div className="collection-record-preview"><div className="collection-mini-photo"><ImageIcon size={20} /><small>Collection record</small></div><div><strong>Collection record</strong><p>Scheduled date, location, condition notes and photographs form part of the transaction history.</p><StatusBadge>Scheduled</StatusBadge></div></div>}
          {i === 4 && <div className="story-comparison"><div><span className="comparison-label">SELLER SUPPLIED</span><img src={timelineImages[0]} alt="Demonstration seller photograph of a fine watch" /><small>Reference image · demonstration</small></div><div className="comparison-divider"><ArrowRight size={17} /></div><div><span className="comparison-label">AT COLLECTION</span><img src={timelineImages[1]} alt="Demonstration collection photograph of a fine watch" /><small>Collection image · demonstration</small></div></div>}
          {i === 5 && <div className="mini-escrow-flow">{["Buyer payment", "Independent provider", "Delivery coordination", "Provider processing"].map((part, index) => <div key={part} className={index < 2 ? "mini-flow-active" : ""}><span>{index < 2 ? <Check size={12} /> : String(index + 1).padStart(2, "0")}</span><small>{part}</small></div>)}</div>}
          {i === 6 && <div className="delivery-record-row"><span className="delivery-record-icon"><Truck size={20} /></span><div><strong>Delivery record</strong><small>Arrangement, progress and completion confirmation</small></div><span className="delivery-record-date">Managed personally</span></div>}
          {i === 7 && <div className="completion-summary"><span><CheckCircle2 size={18} />Buyer &amp; seller confirmation</span><span><FileText size={18} />Document history</span><span><CalendarDays size={18} />Completion date</span></div>}
        </div></article>)}
      </div></section>
      <section className="escrow-explainer section-pad"><div className="page-container escrow-explainer-grid"><div><SectionEyebrow>Independent provider</SectionEyebrow><h2>Clear coordination.<br /><em>Independent funds handling.</em></h2><p>Prestige Exchange does not receive or hold buyer sale proceeds. Any payment, holding or release process is the responsibility of the independent third-party provider and is subject to its own procedures.</p><Notice tone="cream">This visual timeline illustrates coordination stages only. It is not a live payment connection or confirmation of funds.</Notice></div><div className="escrow-stage-card"><div className="escrow-stage-top"><span>COORDINATION TIMELINE</span><span className="demo-tag">DEMONSTRATION</span></div>{["Awaiting buyer payment", "Payment processing", "Funds held by independent provider", "Delivery coordination", "Release instruction submitted", "Provider processes release"].map((label, i) => <div className={`escrow-step ${i < 3 ? "escrow-step-past" : ""}`} key={label}><span className="escrow-step-dot">{i < 3 ? <Check size={12} /> : String(i + 1).padStart(2, "0")}</span><span>{label}</span><small>{i === 2 ? "Independent provider" : i < 2 ? "Status recorded" : "Illustrative stage"}</small></div>)}</div></div></section>
      <section className="section-pad page-cta-strip"><div className="page-container"><div><SectionEyebrow>Begin with a conversation</SectionEyebrow><h2>Thoughtful coordination starts <em>here.</em></h2></div><Link href="/contact" className="button button-primary" onClick={() => notify("Contact details are placeholders in this concept.")}>Make an enquiry <ArrowRight size={16} /></Link></div></section>
    </>
  );
}

function AboutPage() {
  return <>
    <PageIntro kicker="An intentional way of working" title={<>A personal approach to<br /><em>high-value exchanges.</em></>}><p>Prestige Exchange provides a privately managed service designed to bring greater structure, care and coordination to transactions involving high-value goods.</p></PageIntro>
    <section className="about-editorial section-pad"><div className="page-container about-grid"><div className="about-image-panel"><img src="/images/prestige-hero.jpg" alt="A carefully presented vintage watch in a private, considered setting" /><span>Prestige Exchange · A considered service</span></div><div className="about-copy-panel"><SectionEyebrow>What guides us</SectionEyebrow><h2>Good service is often found in <em>what you never have to worry about.</em></h2><p>From initial transaction setup to personal collection and delivery, each exchange is handled through a carefully coordinated process, supported by clear communication and documented transaction records.</p><p>We believe privacy, professionalism and thoughtful organisation should be part of the experience from the outset — not something added later.</p><Link href="/how-it-works" className="text-link">Explore our service approach <ArrowRight size={16} /></Link></div></div></section>
    <section className="philosophy-section section-pad"><div className="page-container"><div className="section-heading-row"><div><SectionEyebrow>Our philosophy</SectionEyebrow><h2>Care, clarity and <em>discretion.</em></h2></div><p className="section-heading-aside">A personal service with a clear operational rhythm, designed around the people involved.</p></div><div className="philosophy-grid">{[[ShieldCheck,"Privacy & discretion","A private transaction structure — not a public catalogue, seller directory or open marketplace."],[UserRound,"Personal management","A considered point of coordination from the first conversation through collection and delivery."],[FileCheck2,"Professional coordination","Relevant information, updates and documents are recorded in an orderly transaction journey."],[Handshake,"Independent roles","Funds are managed by an independent third-party escrow provider, separate from Prestige Exchange."]].map(([Icon,title,text])=>{const I=Icon as LucideIcon;return <article key={String(title)}><I size={23} strokeWidth={1.55}/><h3>{title as string}</h3><p>{text as string}</p></article>;})}</div></div></section>
    <section className="about-quote"><div className="page-container"><SectionEyebrow>Luxury Exchanged. Trust Delivered.</SectionEyebrow><h2>Every exchange deserves<br /><em>a human touch.</em></h2><Link href="/contact" className="button button-gold">Every exchange begins with a conversation <ArrowRight size={16} /></Link></div></section>
  </>;
}

function ContactPage({ notify }: { notify: NoticeFn }) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    notify("Thank you — your enquiry is shown as received in this demonstration.");
  };
  return <>
    <PageIntro kicker="A considered first step" title={<>Every exchange begins<br /><em>with a conversation.</em></>}><p>Tell us a little about the exchange you have in mind. We will be pleased to explain the process and discuss whether the service is a suitable fit.</p></PageIntro>
    <section className="contact-section section-pad"><div className="page-container contact-grid"><div className="contact-details"><div className="contact-detail"><span className="contact-detail-icon"><Mail size={19}/></span><div><small>EMAIL</small><strong>[Business email]</strong><span>Replace with your preferred contact details.</span></div></div><div className="contact-detail"><span className="contact-detail-icon"><UserRound size={19}/></span><div><small>TELEPHONE</small><strong>[Business telephone]</strong><span>Editable placeholder for business contact.</span></div></div><div className="contact-detail"><span className="contact-detail-icon"><MapPin size={19}/></span><div><small>ADDRESS</small><strong>[Business address]</strong><span>Location details to be added by the business.</span></div></div><div className="contact-note"><span className="contact-note-mark">“</span><p>Our role is to make a thoughtful process feel clear, personal and well organised.</p><small>PRESTIGE EXCHANGE</small></div></div><form className="form-card contact-form" onSubmit={handleSubmit}><div className="form-heading"><span>01 / ENQUIRY</span><h2>Tell us about your exchange.</h2><p>Fields marked with an asterisk are required.</p></div><div className="form-grid"><label className="field field-full">Full name <b>*</b><input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label><label className="field field-full">Email address <b>*</b><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label><label className="field field-full">Subject <b>*</b><select name="subject" required defaultValue=""><option value="" disabled>Select an enquiry type</option><option>Discuss a potential exchange</option><option>Existing transaction</option><option>General enquiry</option></select></label><label className="field field-full">Message <b>*</b><textarea name="message" rows={5} placeholder="A few details about what you have in mind…" required /></label></div><div className="form-footer"><span><LockKeyhole size={14}/> Enquiry form · demonstration only</span><Button type="submit" icon={ArrowRight}>Submit enquiry</Button></div></form></div></section>
  </>;
}

const legalContent: Record<string, { title: string; intro: string; sections: [string,string][] }> = {
  terms: {
    title: "Terms & Conditions",
    intro: "This page is a professionally styled placeholder for terms that must be prepared and reviewed for the final service.",
    sections: [["1. Service description", "[Placeholder — describe the Prestige Exchange service, scope of coordination and the roles of the parties. This wording requires review before publication.]"],["2. Transaction arrangements", "[Placeholder — set out how individual transactions are established, amended, paused and completed, including the responsibilities of each party.]"],["3. Independent escrow provider", "[Placeholder — identify how the independent escrow provider is selected and clarify that the provider’s own terms govern any funds handling. Prestige Exchange does not hold buyer sale proceeds.]"],["4. Collection, delivery & documentation", "[Placeholder — describe collection and delivery arrangements, condition records, photographs, insurance and any agreed limitations.]"],["5. Liability, disputes & governing law", "[Placeholder — legal advice is required to prepare appropriate provisions for liability, dispute resolution and governing law.]"],["6. Contact & changes", "[Placeholder — insert business contact details and explain how updates to these terms will be communicated.]"]],
  },
  privacy: {
    title: "Privacy Policy",
    intro: "A considered privacy notice should explain what information is collected, why it is used and how it is handled. The sections below are editable placeholders.",
    sections: [["1. Information we may collect", "[Placeholder — list the personal and transaction information collected from buyers, sellers and enquirers, and describe how it is obtained.]"],["2. How information is used", "[Placeholder — explain the purposes for processing, including transaction administration, communication and record keeping.]"],["3. Sharing & service providers", "[Placeholder — describe which service providers may receive information and under what circumstances.]"],["4. Retention & individual rights", "[Placeholder — specify retention periods, rights available to individuals and how to make a request.]"],["5. Cookies & platform data", "[Placeholder — document any analytics, cookies, local storage or platform technologies in use.]"],["6. Contact the business", "[Placeholder — insert the appropriate privacy contact and business details.]"]],
  },
  cancellation: {
    title: "Cancellation Policy",
    intro: "This editable framework is provided as a layout concept only. Cancellation terms should be tailored to the service and reviewed before publication.",
    sections: [["1. Requesting a cancellation", "[Placeholder — explain how either party should contact Prestige Exchange to request a pause or cancellation.]"],["2. Transaction stage & arrangements", "[Placeholder — describe how the stage of a transaction and any collection, delivery or third-party arrangements may be considered.]"],["3. Third-party escrow arrangements", "[Placeholder — clarify that any payment or refund arrangements are determined by the independent escrow provider under its own terms.]"],["4. Costs & outstanding commitments", "[Placeholder — set out any agreed costs or commitments, with appropriate legal review and clear advance disclosure.]"],["5. Confirmation & records", "[Placeholder — describe how a cancellation decision and relevant transaction records will be confirmed.]"],["6. Further information", "[Placeholder — insert business contact details and any applicable statutory information.]"]],
  },
};

function LegalPage({ kind }: { kind: keyof typeof legalContent }) {
  const page = legalContent[kind];
  return <>
    <PageIntro kicker="Important information · Draft layout" title={<>{page.title}<br /><em>For review.</em></>}><p>{page.intro}</p></PageIntro>
    <section className="legal-section section-pad"><div className="page-container legal-grid"><aside className="legal-sidebar"><div className="legal-sidebar-card"><span className="legal-sidebar-label">DOCUMENT STATUS</span><span className="legal-draft-pill"><span/> Draft placeholder</span><p>Prepared for visual concept only. Please replace all bracketed sections with reviewed wording before launch.</p><Link href="/contact" className="text-link">Contact the business <ArrowRight size={15}/></Link></div></aside><article className="legal-document"><Notice tone="gold" icon={FileCheck2}>This is not legal advice. The wording on this page is deliberately marked for business and legal review.</Notice><p className="legal-intro">{page.intro}</p>{page.sections.map(([heading, content])=><section className="legal-clause" key={heading}><h2>{heading}</h2><p>{content}</p></section>)}<div className="legal-endnote"><span>PRESTIGE EXCHANGE</span><span>Last reviewed: [Date to be added]</span></div></article></div></section>
  </>;
}

function AuthPage({ register, notify }: { register: boolean; notify: NoticeFn }) {
  const [role, setRole] = useState<"buyer" | "seller" | "admin">("buyer");
  const [remember, setRemember] = useState(true);
  const goToPortal = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (register) {
      notify("Invitation registration completed in this demonstration — no account was created.");
      return;
    }
    window.location.assign(role === "admin" ? "/portal/admin" : `/portal/${role}`);
  };
  return <section className="auth-page"><div className="auth-panel-left"><div className="auth-image"/><div className="auth-panel-copy"><Logo light/><SectionEyebrow>Luxury Exchanged. Trust Delivered.</SectionEyebrow><h1>{register ? <>A private invitation.<br /><em>A considered beginning.</em></> : <>Your exchange,<br /><em>in safe hands.</em></>}</h1><p>Access your private transaction experience with Prestige Exchange.</p><div className="auth-assurance"><ShieldCheck size={17}/> Individually managed. Private by design.</div></div><div className="auth-panel-foot">PRESTIGE EXCHANGE <span>PRIVATE CLIENT EXPERIENCE</span></div></div><div className="auth-panel-right"><div className="auth-form-wrap"><Link href="/" className="auth-back"><ArrowLeft size={15}/> Back to Prestige Exchange</Link><div className="auth-form-heading"><SectionEyebrow>{register ? "Invitation acceptance" : "Private client access"}</SectionEyebrow><h2>{register ? "Complete your registration." : "Welcome back."}</h2><p>{register ? "Use the details provided in your personal invitation." : "Sign in to continue to your private transaction."}</p></div>
      <form className="auth-form" onSubmit={goToPortal}>{register && <label className="field">Full name<input type="text" autoComplete="name" placeholder="Your full name" required /></label>}<label className="field">Email address<input type="email" autoComplete="email" placeholder="you@example.com" required /></label><label className="field">Password<input type="password" autoComplete={register ? "new-password" : "current-password"} placeholder="••••••••••••" minLength={8} required /></label>{register && <label className="field">Confirm password<input type="password" autoComplete="new-password" placeholder="Repeat your password" minLength={8} required /></label>}
      {!register && <div className="auth-options"><label className="check-label"><input type="checkbox" checked={remember} onChange={(e)=>setRemember(e.target.checked)}/>Remember me</label><button type="button" className="text-button" onClick={()=>notify("Password recovery is not connected in this demonstration.")}>Forgot password?</button></div>}
      {register && <label className="check-label terms-check"><input type="checkbox" required/>I have read and accept the <Link href="/terms">Terms &amp; Conditions</Link> and <Link href="/privacy">Privacy Policy</Link>.</label>}
      {!register && <div className="role-picker"><span className="role-picker-label">DEMONSTRATION VIEW</span><div>{(["buyer","seller","admin"] as const).map((item)=><button className={role===item?"role-choice active":"role-choice"} type="button" onClick={()=>setRole(item)} key={item}>{item}</button>)}</div></div>}
      <Button type="submit" icon={ArrowRight} className="auth-submit">{register ? "Complete registration" : "Sign in to your portal"}</Button>
      <p className="auth-demo-note"><LockKeyhole size={14}/>{register ? "Invitation acceptance is simulated. No live account is created." : "Concept preview only. Authentication is not connected."}</p>
      {!register && <Link href="/register" className="auth-register-link">Have a personal invitation? <strong>Accept invitation</strong></Link>}
      {register && <Link href="/login" className="auth-register-link">Already registered? <strong>Sign in</strong></Link>}
      </form><div className="auth-role-shortcuts"><span>Preview a portal</span><Link href="/portal/buyer">Buyer</Link><Link href="/portal/seller">Seller</Link><Link href="/portal/admin">Administrator</Link></div></div></div></section>;
}

function ClientPortal({
  role,
  transaction,
  notify,
  update,
}: {
  role: "buyer" | "seller";
  transaction: Transaction;
  notify: NoticeFn;
  update: (patch: Partial<Transaction>) => void;
}) {
  const [tab, setTab] = useState("Overview");
  const [accepted, setAccepted] = useState(false);
  const [fileName, setFileName] = useState("");
  const [noticeRead, setNoticeRead] = useState(false);
  const roleTitle = role === "buyer" ? "Buyer" : "Seller";
  const tabNames = ["Overview", "My transaction", "Documents", "Activity"];
  const progress = role === "buyer" ? 43 : 56;
  const nextAction = role === "buyer" ? "Review and acknowledge the transaction agreement" : "Add current photographs of the goods";
  return <div className="client-portal">
    <aside className="client-sidebar"><div className="client-brand"><Logo light/></div><div className="portal-user"><span className="avatar avatar-gold">{role === "buyer" ? "EA" : "OB"}</span><div><strong>{role === "buyer" ? "Eleanor Ashford" : "Oliver Bennett"}</strong><span>{roleTitle} portal</span></div></div><span className="sidebar-section-title">YOUR EXCHANGE</span><nav className="client-nav">{tabNames.map((item,i)=>{const icons=[LayoutDashboard,ClipboardList,FileText,Activity];const I=icons[i];return <button type="button" onClick={()=>setTab(item)} className={tab===item?"client-nav-link selected":"client-nav-link"} key={item}><I size={17}/>{item}{item==="Documents"&&<span className="nav-count">2</span>}</button>;})}</nav><div className="client-sidebar-note"><ShieldCheck size={17}/><p>Your view is private to this transaction.</p><span>DEMONSTRATION PORTAL</span></div><Link href="/" className="client-exit-link"><ArrowLeft size={15}/> Return to website</Link></aside>
    <div className="client-main"><header className="client-topbar"><div><span className="portal-overline">PRIVATE CLIENT PORTAL</span><strong>Prestige Exchange</strong></div><div className="client-top-actions"><button type="button" className="icon-button" aria-label="Notifications" onClick={()=>{setNoticeRead(true);notify("You’re all caught up in this demonstration.");}}><Bell size={17}/>{!noticeRead&&<i/>}</button><span className="client-top-divider"/><div className="client-top-profile"><span className="avatar avatar-small">{role === "buyer" ? "EA" : "OB"}</span><span>{roleTitle}</span><ChevronDown size={14}/></div></div></header>
      <main className="client-content"><div className="client-welcome-row"><div><SectionEyebrow>GOOD MORNING · PRIVATE PORTAL</SectionEyebrow><h1>{role === "buyer" ? "Welcome, Eleanor." : "Welcome, Oliver."}</h1><p>Your exchange is being personally coordinated by Prestige Exchange.</p></div><span className="demo-pill"><span/> DEMO VIEW</span></div>
      <Notice tone="cream" icon={LockKeyhole}>Concept preview with sample records. Sign-in, document transfer and notifications are simulated — no live account or private file storage is connected.</Notice>
      <div className="client-stat-grid"><div className="client-stat-card"><span>TRANSACTION REFERENCE</span><strong>{transaction.ref}</strong><small>Created 12 June 2026</small></div><div className="client-stat-card"><span>GOODS</span><strong>{transaction.title}</strong><small>{transaction.category}</small></div><div className="client-stat-card"><span>AGREED VALUE</span><strong>{money(transaction.value)}</strong><small>Recorded for this transaction</small></div><div className="client-stat-card"><span>TRANSACTION STATUS</span><strong className="client-status-text">{transaction.status}</strong><small><StatusBadge>{transaction.collection}</StatusBadge></small></div></div>
      <div className="client-progress-card"><div className="client-progress-head"><div><span className="subtle-label">TRANSACTION PROGRESS</span><h2>A considered journey, step by step.</h2></div><strong>{progress}%</strong></div><div className="progress-track"><span style={{width:`${progress}%`}}/></div><div className="progress-stages"><span className="stage-complete"><CheckCircle2 size={16}/>Private setup</span><span className="stage-complete"><CheckCircle2 size={16}/>Agreement review</span><span className="stage-current"><span className="stage-dot"/>Collection</span><span><span className="stage-dot"/>Delivery</span><span><span className="stage-dot"/>Completion</span></div></div>
      <div className="client-layout-grid"><div className="client-main-column"><div className="client-tabs">{tabNames.map(item=><button key={item} type="button" className={tab===item?"client-tab active":"client-tab"} onClick={()=>setTab(item)}>{item}</button>)}</div>
      {tab === "Overview" && <><div className="next-action-card"><span className="next-action-icon"><Sparkles size={19}/></span><div><span className="subtle-label">NEXT REQUIRED ACTION</span><h3>{nextAction}</h3><p>{role === "buyer" ? "Please review the transaction information and confirm your acknowledgement." : "Please upload clear photographs of the goods from several angles."}</p></div><Button variant="outline" onClick={()=>setTab(role==="buyer"?"Documents":"My transaction")} icon={ArrowRight}>{role === "buyer" ? "Review agreement" : "Add photographs"}</Button></div>
      <div className="client-card"><div className="card-heading"><div><span className="subtle-label">YOUR TRANSACTION</span><h2>{transaction.title}</h2></div><StatusBadge>{transaction.status}</StatusBadge></div><p className="transaction-description">{transaction.description}</p><div className="transaction-facts"><div><span>Transaction reference</span><strong>{transaction.ref}</strong></div><div><span>Collection</span><strong>{transaction.collectionDate || "To be arranged"}</strong></div><div><span>Delivery</span><strong>{transaction.deliveryDate || "To be arranged"}</strong></div></div><div className="client-funds-note"><ShieldCheck size={16}/><span>Funds are managed by an independent third-party escrow provider. Prestige Exchange does not hold buyer sale proceeds.</span></div></div>
      <div className="client-card"><div className="card-heading"><div><span className="subtle-label">RECENT ACTIVITY</span><h2>Transaction history</h2></div><button className="text-button" onClick={()=>setTab("Activity")} type="button">View all <ArrowRight size={14}/></button></div><ActivityRows compact/></div></>}
      {tab === "My transaction" && <div className="client-card"><div className="card-heading"><div><span className="subtle-label">TRANSACTION DETAILS</span><h2>{transaction.ref}</h2></div><StatusBadge>{transaction.status}</StatusBadge></div><div className="transaction-detail-grid"><div><span>Goods</span><strong>{transaction.title}</strong><p>{transaction.description}</p></div><div><span>Agreed transaction value</span><strong>{money(transaction.value)}</strong><p>Recorded for this transaction.</p></div><div><span>Collection arrangements</span><strong>{transaction.collection}</strong><p>{transaction.collectionDate || "Date to be confirmed with you."}</p></div><div><span>Delivery arrangements</span><strong>{transaction.delivery}</strong><p>{transaction.deliveryDate || "To be confirmed once collection is complete."}</p></div></div><div className="client-funds-note"><ShieldCheck size={16}/><span>Escrow coordination is shown for information only; funds are managed solely by the independent provider.</span></div></div>}
      {tab === "Documents" && <div className="client-card"><div className="card-heading"><div><span className="subtle-label">DOCUMENTS &amp; ACKNOWLEDGEMENTS</span><h2>Relevant to your exchange</h2></div><span className="document-count">02</span></div><div className="client-document-list"><div className="client-document"><span className="doc-icon"><FileText size={18}/></span><div><strong>{role} transaction agreement</strong><small>Version 1.0 · 12 June 2026</small></div><button className="text-button" type="button" onClick={()=>notify("Document preview is simulated in this concept.")}>View <ArrowUpRight size={14}/></button></div><div className="client-document"><span className="doc-icon"><FileCheck2 size={18}/></span><div><strong>Transaction information sheet</strong><small>Reference {transaction.ref} · 12 June 2026</small></div><button className="text-button" type="button" onClick={()=>notify("Document preview is simulated in this concept.")}>View <ArrowUpRight size={14}/></button></div></div><label className="acceptance-box"><input type="checkbox" checked={accepted} onChange={e=>setAccepted(e.target.checked)}/><span><strong>I acknowledge the {role} transaction agreement.</strong><small>This demonstration records a simulated acknowledgement, not a legal acceptance.</small></span></label><div className="acceptance-action-row"><span>{accepted?`Acknowledged ${new Date().toLocaleString("en-GB",{dateStyle:"medium",timeStyle:"short"})}`:"Your acknowledgement has not been recorded."}</span><Button onClick={()=>{if(!accepted){notify("Please tick the acknowledgement box first.");return;}notify("Document acknowledgement recorded in this demo.");}} icon={Check}>Record acknowledgement</Button></div></div>}
      {tab === "Activity" && <div className="client-card"><div className="card-heading"><div><span className="subtle-label">TRANSACTION HISTORY</span><h2>Updates to date</h2></div><span className="demo-tag">SIMULATED</span></div><ActivityRows/></div>}
      </div><aside className="client-side-column"><div className="client-side-card next-step-side"><span className="subtle-label">A NOTE FROM YOUR COORDINATOR</span><div className="coordinator-avatar">PE</div><h3>A personal point of contact.</h3><p>Your Prestige Exchange coordinator will keep you informed as the transaction progresses.</p><button className="text-link" type="button" onClick={()=>notify("Messaging is a visual demonstration only.")}>Send a message <ArrowRight size={14}/></button></div><div className="client-side-card"><span className="subtle-label">DOCUMENT UPLOAD</span><h3>{role === "buyer" ? "A requested document?" : "Add photographs of the goods."}</h3><p>{role === "buyer" ? "Upload an item requested by your coordinator." : "Share clear photographs for the private transaction record."}</p><label className="upload-dropzone"><Upload size={18}/><strong>{fileName || "Choose a file to preview"}</strong><small>Files are not stored or sent in this demo</small><input type="file" onChange={e=>{const file=e.target.files?.[0];if(file){setFileName(file.name);notify(`${file.name} selected for demonstration.`);}}}/></label></div><div className="client-side-card"><span className="subtle-label">ESCROW COORDINATION</span><div className="escrow-mini-status"><span className="escrow-mini-dot"/><strong>{transaction.escrow}</strong></div><p>Independent provider manages funds and its own processing steps.</p><span className="private-note"><ShieldCheck size={14}/>Prestige Exchange does not hold funds</span></div></aside></div>
      <div className="client-footer-note"><span>PRESTIGE EXCHANGE</span><span>Private client experience · Demonstration only</span></div></main></div>
  </div>;
}

function ActivityRows({ compact = false }: { compact?: boolean }) {
  const entries = [
    ["Transaction record created", "12 June 2026 · 09:15", CheckCircle2],
    ["Private invitations prepared", "12 June 2026 · 10:30", Mail],
    ["Agreement available for review", "13 June 2026 · 11:05", FileCheck2],
    ["Collection arrangements updated", "18 June 2026 · 14:20", CalendarDays],
  ] as const;
  return <div className={`activity-rows ${compact?"activity-compact":""}`}>{(compact?entries.slice(0,3):entries).map(([title,date,Icon])=><div className="activity-row" key={title}><span className="activity-icon"><Icon size={16}/></span><div><strong>{title}</strong><small>{date}</small></div><span className="activity-timeline-dot"/></div>)}</div>;
}

function AdminShell({
  section,
  subSection,
  transactions,
  onCreate,
  onUpdate,
  notify,
  selectedRef,
  setSelectedRef,
}: {
  section: string;
  subSection: string;
  transactions: Transaction[];
  onCreate: (item: Transaction) => void;
  onUpdate: (id: string, patch: Partial<Transaction>) => void;
  notify: NoticeFn;
  selectedRef: string;
  setSelectedRef: (ref: string) => void;
}) {
  const activeItem = transactions.find(item=>item.ref===selectedRef) || transactions[0];
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [detailTab, setDetailTab] = useState("Overview");
  const selectedLabel = section === "transaction-detail" ? "Transaction detail" : section === "dashboard" ? "Dashboard" : adminNav.find(item=>item.href.endsWith(`/${section}`))?.label || (section === "transactions" ? "All transactions" : "Dashboard");
  const isCreate = section === "transactions" && subSection === "create";
  return <div className="admin-platform">
    <aside className={`admin-sidebar ${mobileSidebar?"admin-sidebar-open":""}`}><div className="admin-brand"><Logo light/><span className="admin-brand-caption">EXCHANGE MANAGEMENT</span></div><div className="admin-profile"><span className="admin-avatar">PE</span><div><strong>Prestige Exchange</strong><span>Administrator</span></div><ChevronDown size={14}/></div><nav className="admin-nav" aria-label="Administrator navigation">{["Workspace","People","Operations","Management"].map(group=><div className="admin-nav-group" key={group}><span className="admin-nav-group-label">{group}</span>{adminNav.filter(item=>item.group===group).map(item=>{const active=section==="dashboard"?item.label==="Dashboard":isCreate?item.href.endsWith("/transactions/create"):section==="transaction-detail"?item.href.endsWith("/transactions"):item.href.endsWith(`/${section}`);const I=item.icon;return <Link href={item.href} className={`admin-nav-link ${active?"active":""}`} key={item.href} onClick={()=>setMobileSidebar(false)}><I size={17} strokeWidth={1.8}/><span>{item.label}</span>{item.label==="Notifications"&&<i className="nav-notification-dot"/>}</Link>;})}</div>)}</nav><div className="admin-sidebar-bottom"><div className="admin-preview-label"><span/> DEMONSTRATION MODE</div><Link href="/" className="admin-back-link"><ArrowLeft size={15}/>Return to website</Link></div></aside>
    <div className="admin-main"><header className="admin-topbar"><div className="admin-topbar-left"><button className="admin-mobile-menu" type="button" aria-label="Toggle menu" onClick={()=>setMobileSidebar(!mobileSidebar)}><Menu size={19}/></button><div className="admin-breadcrumb"><span>Workspace</span><ChevronRight size={14}/><strong>{selectedLabel}</strong></div></div><div className="admin-topbar-actions"><span className="admin-current-date">{new Date().toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}</span><button className="icon-button admin-bell" type="button" aria-label="Notifications" onClick={()=>notify("No new administrator alerts in this demonstration.")}><Bell size={17}/><i/></button><span className="admin-top-divider"/><div className="admin-top-profile"><span className="admin-avatar admin-avatar-small">PE</span><div><strong>Administrator</strong><small>Operations</small></div><ChevronDown size={14}/></div></div></header>
    <main className="admin-content"><div className="admin-content-top"><div><span className="admin-overline">PRESTIGE EXCHANGE <span>/</span> {selectedLabel.toUpperCase()}</span><h1>{isCreate?"Create a transaction":section==="transaction-detail"?activeItem?.ref:selectedLabel}</h1><p>{isCreate?"Establish a private exchange record and prepare individual invitations.":section==="dashboard"?"A considered view of the exchanges in your care.":section==="transactions"?"Review and coordinate each private transaction.":section==="transaction-detail"?activeItem?.title:"Manage the details and next steps with clarity."}</p></div>{section!=="transaction-detail"&&<Link href="/portal/admin/transactions/create" className="button button-primary"><Plus size={16}/> New transaction</Link>}{section==="transaction-detail"&&<Link href="/portal/admin/transactions" className="button button-outline"><ArrowLeft size={15}/> All transactions</Link>}</div>
      <Notice tone="cream" icon={LockKeyhole}>Concept preview · Sample records and simulated actions. This dashboard is not a live transaction system; no email, payment or escrow connection is active.</Notice>
      {section==="dashboard"&&<AdminOverview transactions={transactions} notify={notify}/>}
      {section==="transactions"&&isCreate&&<CreateTransaction onCreate={onCreate} notify={notify} transactions={transactions}/>}
      {section==="transactions"&&!isCreate&&<TransactionsView transactions={transactions} notify={notify} onSelect={(ref)=>{setSelectedRef(ref);}}/>}
      {section==="transaction-detail"&&activeItem&&<TransactionDetail transaction={activeItem} notify={notify} update={(patch)=>onUpdate(activeItem.id,patch)} tab={detailTab} setTab={setDetailTab}/>}
      {section==="collections"&&<WorkflowView mode="collection" transactions={transactions} update={onUpdate} notify={notify}/>}
      {section==="deliveries"&&<WorkflowView mode="delivery" transactions={transactions} update={onUpdate} notify={notify}/>}
      {section==="verification"&&<VerificationView notify={notify}/>}
      {section==="escrow"&&<EscrowView transactions={transactions} update={onUpdate} notify={notify}/>}
      {section==="documents"&&<DocumentsView transactions={transactions} notify={notify}/>}
      {section==="notifications"&&<NotificationsView notify={notify}/>}
      {(section==="buyers"||section==="sellers")&&<PeopleView role={section as "buyers"|"sellers"} transactions={transactions} notify={notify}/>}
      {section==="settings"&&<SettingsView notify={notify}/>}
      <div className="admin-footer"><span>PRESTIGE EXCHANGE · OPERATIONS</span><span>DEMONSTRATION PLATFORM · SAMPLE DATA</span></div>
    </main></div>
  </div>;
}

function AdminOverview({ transactions, notify }: { transactions: Transaction[]; notify: NoticeFn }) {
  const stats = [
    ["Total transactions", String(transactions.length+3).padStart(2,"0"), ClipboardList, "Across all records"],
    ["Active transactions", "07", Activity, "In progress"],
    ["Awaiting party action", "03", Clock3, "Buyer or seller"],
    ["Collection pending", "02", Archive, "Next: 24 June"],
    ["Delivery pending", "03", Truck, "In coordination"],
    ["Escrow coordination", "04", CircleDollarSign, "Provider status"],
    ["Completed", "12", CheckCircle2, "This quarter"],
  ] as const;
  return <div className="admin-dashboard"><div className="admin-stat-grid">{stats.map(([label,value,Icon,note])=><div className="admin-stat-card" key={label}><div className="admin-stat-top"><span>{label}</span><Icon size={17} strokeWidth={1.7}/></div><strong>{value}</strong><small>{note}</small></div>)}</div>
    <div className="admin-overview-grid"><section className="admin-panel"><div className="panel-head"><div><span className="subtle-label">OPERATIONAL OVERVIEW</span><h2>Transaction status</h2></div><span className="demo-tag">LAST 30 DAYS</span></div><div className="status-overview-list">{[["In progress",63,"#123c30"],["Awaiting action",31,"#c6a15b"],["Collection & delivery",48,"#52786c"],["Completed",76,"#9cae9f"]].map(([label,value,color])=><div className="status-overview-item" key={String(label)}><span>{label}</span><div className="status-bar-track"><span style={{width:`${value}%`,backgroundColor:String(color)}}/></div><strong>{value}%</strong></div>)}</div><div className="panel-footnote"><span className="legend-dot"/>Illustrative distribution · demonstration records</div></section>
      <section className="admin-panel task-panel"><div className="panel-head"><div><span className="subtle-label">REQUIRES ATTENTION</span><h2>Priority tasks</h2></div><span className="task-count">03</span></div>{[["Review seller documents","PE-26038 · Leica M6",FileText],["Confirm collection window","PE-26041 · Calatrava",CalendarDays],["Record verification outcome","PE-26032 · Print",Camera]].map(([title,ref,Icon])=>{const I=Icon as LucideIcon;return <button type="button" className="task-row" key={String(title)} onClick={()=>notify(`${String(title)} opened in the demonstration.`)}><span className="task-icon"><I size={17}/></span><span><strong>{title as string}</strong><small>{ref as string}</small></span><ArrowUpRight size={15}/></button>;})}<button type="button" className="text-link task-see-all" onClick={()=>notify("Task list opened in this demo.")}>View all tasks <ArrowRight size={15}/></button></section></div>
    <div className="admin-overview-grid admin-lower-grid"><section className="admin-panel"><div className="panel-head"><div><span className="subtle-label">LATEST RECORDS</span><h2>Recent activity</h2></div><Link href="/portal/admin/transactions" className="text-button">All transactions <ArrowRight size={14}/></Link></div><div className="admin-recent-list">{transactions.slice(0,4).map((tx,i)=><div className="admin-recent-row" key={tx.id}><span className="recent-index">0{i+1}</span><div className="recent-main"><Link href={`/portal/admin/transaction-detail?ref=${encodeURIComponent(tx.ref)}`}><strong>{tx.ref}</strong><span>{tx.title}</span></Link></div><StatusBadge>{tx.status}</StatusBadge><small>{tx.updated}</small></div>)}</div></section>
      <section className="admin-panel schedule-panel"><div className="panel-head"><div><span className="subtle-label">UPCOMING ARRANGEMENTS</span><h2>Collection &amp; delivery</h2></div><CalendarDays size={17}/></div><div className="schedule-item"><span className="schedule-date"><strong>24</strong><small>JUN</small></span><span><strong>Collection · PE-26041</strong><small>Calatrava 18k wristwatch · London</small></span><StatusBadge>Scheduled</StatusBadge></div><div className="schedule-item"><span className="schedule-date"><strong>25</strong><small>JUN</small></span><span><strong>Delivery · PE-26026</strong><small>Cartier desk clock · London</small></span><StatusBadge>Scheduled</StatusBadge></div><button className="text-link" type="button" onClick={()=>notify("Calendar view is a demonstration.")}>Open arrangements <ArrowRight size={14}/></button></section></div>
  </div>;
}

function TransactionsView({ transactions, notify, onSelect }: { transactions: Transaction[]; notify: NoticeFn; onSelect: (ref:string)=>void }) {
  const [query,setQuery]=useState("");
  const [status,setStatus]=useState("All statuses");
  const [page,setPage]=useState(1);
  const statuses=["All statuses",...Array.from(new Set(transactions.map(tx=>tx.status)))];
  const filtered=useMemo(()=>transactions.filter(tx=>`${tx.ref} ${tx.title} ${tx.buyer} ${tx.seller}`.toLowerCase().includes(query.toLowerCase())&&(status==="All statuses"||tx.status===status)),[transactions,query,status]);
  const perPage=4;
  const visible=filtered.slice((page-1)*perPage,page*perPage);
  const open=(ref:string)=>{onSelect(ref); window.localStorage.setItem("prestige-selected-ref",ref);};
  return <div className="admin-panel transactions-panel"><div className="transactions-toolbar"><div className="table-search"><Search size={17}/><input value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}} placeholder="Search reference, goods or party…" aria-label="Search transactions"/><kbd>⌘ K</kbd></div><label className="filter-select"><span>STATUS</span><select value={status} onChange={e=>{setStatus(e.target.value);setPage(1);}}>{statuses.map(item=><option key={item}>{item}</option>)}</select><ChevronDown size={14}/></label><button type="button" className="icon-button filter-icon" aria-label="Filters" onClick={()=>notify("Additional filters are available in the full platform concept.")}><span>FILTERS</span><ChevronDown size={14}/></button></div>
    <div className="table-scroll"><table className="admin-table"><thead><tr><th>REFERENCE</th><th>GOODS</th><th>BUYER / SELLER</th><th>VALUE</th><th>STATUS</th><th>COLLECTION</th><th>DELIVERY</th><th>ESCROW COORDINATION</th><th>UPDATED</th><th></th></tr></thead><tbody>{visible.map(tx=><tr key={tx.id}><td><Link className="reference-link" href={`/portal/admin/transaction-detail?ref=${encodeURIComponent(tx.ref)}`} onClick={()=>open(tx.ref)}>{tx.ref}</Link></td><td><strong>{tx.title}</strong><small>{tx.category}</small></td><td><span>{tx.buyer}</span><small>Seller · {tx.seller}</small></td><td className="table-value">{money(tx.value)}</td><td><StatusBadge>{tx.status}</StatusBadge></td><td><StatusBadge>{tx.collection}</StatusBadge></td><td><StatusBadge>{tx.delivery}</StatusBadge></td><td><span className="table-escrow">{tx.escrow}</span></td><td className="table-updated">{tx.updated}</td><td><Link href={`/portal/admin/transaction-detail?ref=${encodeURIComponent(tx.ref)}`} className="table-open" aria-label={`View ${tx.ref}`} onClick={()=>open(tx.ref)}><ArrowUpRight size={16}/></Link></td></tr>)}</tbody></table>{visible.length===0&&<div className="table-empty"><Search size={22}/><strong>No transactions found</strong><span>Try a different search term or status.</span></div>}</div>
    <div className="table-footer"><span>Showing <strong>{filtered.length===0?0:(page-1)*perPage+1}–{Math.min(page*perPage,filtered.length)}</strong> of <strong>{filtered.length}</strong> transactions</span><div><button type="button" disabled={page===1} onClick={()=>setPage(Math.max(1,page-1))}><ArrowLeft size={14}/> Previous</button><span>Page {page} of {Math.max(1,Math.ceil(filtered.length/perPage))}</span><button type="button" disabled={page>=Math.ceil(filtered.length/perPage)} onClick={()=>setPage(page+1)}>Next <ArrowRight size={14}/></button></div></div>
  </div>;
}

function CreateTransaction({ onCreate, notify, transactions }: { onCreate: (tx:Transaction)=>void; notify: NoticeFn; transactions:Transaction[] }) {
  const [form,setForm]=useState({title:"",description:"",category:"Fine watches",value:"",buyer:"",buyerEmail:"",seller:"",sellerEmail:"",collection:"",delivery:"",notes:"",documents:"Buyer agreement, Seller agreement"});
  const [saved,setSaved]=useState(false);
  const nextRef=`PE-2026-${String(42+transactions.length).padStart(2,"0")}`;
  const field=(key:keyof typeof form,value:string)=>setForm(current=>({...current,[key]:value}));
  const submit=(event:FormEvent<HTMLFormElement>,draft:boolean)=>{event.preventDefault();if(!draft&&(!form.title||!form.buyer||!form.seller||!form.value)){notify("Add the goods, buyer, seller and agreed value before creating the record.");return;}const tx:Transaction={id:`${Date.now()}`,ref:nextRef,title:form.title||"Untitled transaction",description:form.description||"Description to be completed.",category:form.category,value:Number(form.value)||0,buyer:form.buyer||"Buyer name to be added",buyerEmail:form.buyerEmail||"buyer@example.test",seller:form.seller||"Seller name to be added",sellerEmail:form.sellerEmail||"seller@example.test",status:draft?"Draft":"Awaiting invitations",collection:draft?"Not Scheduled":"Not Scheduled",delivery:"Not Scheduled",escrow:"Awaiting buyer payment",updated:"Just now"};onCreate(tx);setSaved(true);notify(draft?`${nextRef} saved as a draft.`:`${nextRef} created. Invitations remain a manual demonstration.`);};
  return <form className="admin-panel create-form" onSubmit={e=>submit(e,false)}><div className="create-form-intro"><div><span className="subtle-label">NEW PRIVATE RECORD</span><h2>Transaction details</h2><p>Only invited participants will see their relevant transaction information.</p></div><div className="reference-preview"><span>TRANSACTION REFERENCE</span><strong>{nextRef}</strong><small>Auto-generated demonstration value</small></div></div>
    <div className="form-section-title"><span>01</span><h3>Goods &amp; agreed value</h3></div><div className="form-grid admin-form-grid"><label className="field field-full">Goods title <b>*</b><input value={form.title} onChange={e=>field("title",e.target.value)} placeholder="e.g. 18k gold wristwatch" required /></label><label className="field field-full">Goods description<textarea rows={3} value={form.description} onChange={e=>field("description",e.target.value)} placeholder="Relevant details, condition and accompanying items…" /></label><label className="field">Category<select value={form.category} onChange={e=>field("category",e.target.value)}><option>Fine watches</option><option>Fine jewellery</option><option>Art &amp; collectables</option><option>Antiquities &amp; design</option><option>Collectable cameras</option><option>Other high-value goods</option></select></label><label className="field">Agreed transaction value (£) <b>*</b><input type="number" min="0" value={form.value} onChange={e=>field("value",e.target.value)} placeholder="0.00" required /></label></div>
    <div className="form-section-title"><span>02</span><h3>Private participants</h3></div><div className="form-grid admin-form-grid"><label className="field">Buyer name <b>*</b><input value={form.buyer} onChange={e=>field("buyer",e.target.value)} placeholder="Full name" required /></label><label className="field">Buyer email <b>*</b><input type="email" value={form.buyerEmail} onChange={e=>field("buyerEmail",e.target.value)} placeholder="buyer@example.com" required /></label><label className="field">Seller name <b>*</b><input value={form.seller} onChange={e=>field("seller",e.target.value)} placeholder="Full name" required /></label><label className="field">Seller email <b>*</b><input type="email" value={form.sellerEmail} onChange={e=>field("sellerEmail",e.target.value)} placeholder="seller@example.com" required /></label></div>
    <div className="form-section-title"><span>03</span><h3>Collection &amp; delivery</h3></div><div className="form-grid admin-form-grid"><label className="field">Collection details<textarea rows={3} value={form.collection} onChange={e=>field("collection",e.target.value)} placeholder="Location placeholder, preferred date or arrangements" /></label><label className="field">Delivery details<textarea rows={3} value={form.delivery} onChange={e=>field("delivery",e.target.value)} placeholder="Destination placeholder, preferred date or arrangements" /></label></div>
    <div className="form-section-title"><span>04</span><h3>Documents &amp; internal notes</h3></div><div className="form-grid admin-form-grid"><label className="field">Required documents<textarea rows={2} value={form.documents} onChange={e=>field("documents",e.target.value)} placeholder="Separate document names with commas" /></label><label className="field">Internal administrator notes<textarea rows={2} value={form.notes} onChange={e=>field("notes",e.target.value)} placeholder="Private operational notes — not shared with participants" /></label></div>
    <div className="form-sim-note"><ShieldCheck size={17}/><span>Saving and invitation buttons are simulated. No message is sent and no live account is created.</span></div><div className="create-form-actions"><Button variant="outline" onClick={()=>submit({preventDefault:()=>{}} as FormEvent<HTMLFormElement>,true)} icon={FileText}>Save draft</Button><div><Button variant="quiet" onClick={()=>notify("Buyer invitation preview prepared. No email has been sent.")} icon={Mail}>Preview buyer invitation</Button><Button variant="quiet" onClick={()=>notify("Seller invitation preview prepared. No email has been sent.")} icon={Mail}>Preview seller invitation</Button><Button type="submit" icon={ArrowRight}>{saved?"Create another transaction":"Create transaction"}</Button></div></div>
  </form>;
}

function TransactionDetail({ transaction, notify, update, tab, setTab }: { transaction:Transaction; notify:NoticeFn; update:(patch:Partial<Transaction>)=>void; tab:string; setTab:(tab:string)=>void }) {
  const tabs=["Overview","Buyer details","Seller details","Documents","Photographs","Collection","Verification","Delivery","Escrow","Activity log"];
  return <div className="transaction-detail-view"><div className="detail-summary-strip"><div><span className="subtle-label">GOODS</span><strong>{transaction.title}</strong></div><div><span className="subtle-label">AGREED VALUE</span><strong>{money(transaction.value)}</strong></div><div><span className="subtle-label">BUYER</span><strong>{transaction.buyer}</strong></div><div><span className="subtle-label">SELLER</span><strong>{transaction.seller}</strong></div><div><span className="subtle-label">TRANSACTION STATUS</span><StatusBadge>{transaction.status}</StatusBadge></div></div><div className="detail-tabs">{tabs.map(label=><button key={label} type="button" className={tab===label?"detail-tab active":"detail-tab"} onClick={()=>setTab(label)}>{label}</button>)}</div>
    {tab==="Overview"&&<div className="detail-overview-grid"><section className="admin-panel detail-main-panel"><div className="panel-head"><div><span className="subtle-label">TRANSACTION OVERVIEW</span><h2>{transaction.ref}</h2></div><StatusBadge>{transaction.status}</StatusBadge></div><p className="detail-description">{transaction.description}</p><div className="detail-kv-grid"><div><span>Category</span><strong>{transaction.category}</strong></div><div><span>Agreed value</span><strong>{money(transaction.value)}</strong></div><div><span>Collection date</span><strong>{transaction.collectionDate||"Not scheduled"}</strong></div><div><span>Delivery date</span><strong>{transaction.deliveryDate||"Not scheduled"}</strong></div><div><span>Collection status</span><StatusBadge>{transaction.collection}</StatusBadge></div><div><span>Delivery status</span><StatusBadge>{transaction.delivery}</StatusBadge></div></div><div className="detail-actions"><label className="field">Update transaction status<select value={transaction.status} onChange={e=>{update({status:e.target.value,updated:"Just now"});notify(`Transaction status changed to ${e.target.value}.`);}}>{["Awaiting invitations","Awaiting buyer action","Awaiting seller documents","Collection scheduled","In verification","Delivery coordination","Completed","On hold"].map(item=><option key={item}>{item}</option>)}</select></label><Button variant="outline" onClick={()=>notify("Transaction summary copied in the demo.")} icon={ArrowUpRight}>Share internal summary</Button></div></section><div className="detail-aside-stack"><section className="admin-panel"><span className="subtle-label">PROGRESS CHECKPOINTS</span><h3>Transaction journey</h3><div className="detail-checkpoints">{[["Created",true],["Invitations",true],["Agreement",true],["Collection",transaction.collection==="Collected"],["Verification",transaction.status==="In verification"||transaction.status==="Completed"],["Delivery",transaction.delivery==="Delivered"]].map(([label,done])=><div key={String(label)} className={done?"checkpoint done":"checkpoint"}><span>{done?<Check size={12}/>:<i/>}</span><strong>{label as string}</strong></div>)}</div></section><section className="admin-panel"><span className="subtle-label">ESCROW COORDINATION</span><h3>{transaction.escrow}</h3><p>Independent provider status, recorded for coordination only.</p><Link href="/portal/admin/escrow" className="text-link">Open escrow tracking <ArrowRight size={14}/></Link></section></div></div>}
    {tab==="Buyer details"&&<PartyDetail role="buyer" transaction={transaction} notify={notify}/>}
    {tab==="Seller details"&&<PartyDetail role="seller" transaction={transaction} notify={notify}/>}
    {tab==="Documents"&&<DocumentsView transactions={[transaction]} notify={notify}/>}
    {tab==="Photographs"&&<VerificationView notify={notify}/>}
    {tab==="Collection"&&<WorkflowView mode="collection" transactions={[transaction]} update={()=>{}} notify={notify}/>}
    {tab==="Verification"&&<VerificationView notify={notify}/>}
    {tab==="Delivery"&&<WorkflowView mode="delivery" transactions={[transaction]} update={()=>{}} notify={notify}/>}
    {tab==="Escrow"&&<EscrowView transactions={[transaction]} update={()=>{}} notify={notify}/>}
    {tab==="Activity log"&&<section className="admin-panel detail-activity-panel"><div className="panel-head"><div><span className="subtle-label">AUDIT TRAIL · SIMULATED</span><h2>Transaction activity</h2></div></div><ActivityRows/></section>}
  </div>;
}

function PartyDetail({role,transaction,notify}:{role:"buyer"|"seller";transaction:Transaction;notify:NoticeFn}) {
  const name=role==="buyer"?transaction.buyer:transaction.seller;
  const email=role==="buyer"?transaction.buyerEmail:transaction.sellerEmail;
  return <section className="admin-panel party-detail"><div className="party-avatar">{name.split(" ").map(v=>v[0]).slice(0,2).join("")}</div><div><span className="subtle-label">PRIVATE {role.toUpperCase()} DETAILS</span><h2>{name}</h2><p>{email}</p><div className="party-info-grid"><span><small>INVITATION STATUS</small><StatusBadge>Invitation prepared</StatusBadge></span><span><small>AGREEMENT STATUS</small><StatusBadge>Awaiting acknowledgement</StatusBadge></span><span><small>ACCOUNT VIEW</small><strong>Individual access · private to transaction</strong></span></div><Button variant="outline" onClick={()=>notify(`${role} invitation preview opened. No email has been sent.`)} icon={Mail}>Preview {role} invitation</Button></div></section>;
}

function WorkflowView({mode,transactions,update,notify}:{mode:"collection"|"delivery";transactions:Transaction[];update:(id:string,patch:Partial<Transaction>)=>void;notify:NoticeFn}) {
  const collection=mode==="collection";
  const [selected,setSelected]=useState(transactions[0]?.id||"");
  const active=transactions.find(item=>item.id===selected)||transactions[0];
  const [note,setNote]=useState("");
  if(!active)return <section className="admin-panel empty-panel">No active records are available.</section>;
  const status=collection?active.collection:active.delivery;
  const statusOptions=collection?["Not Scheduled","Scheduled","Collection Arranged","Collected","Issue Reported"]:["Not Scheduled","Scheduled","In transit","Delivered","Issue Reported"];
  const saveStatus=(value:string)=>{update(active.id,collection?{collection:value,status:value==="Collected"?"In verification":active.status,collectionDate:value==="Scheduled"?(active.collectionDate||"To be confirmed"):active.collectionDate,updated:"Just now"}:{delivery:value,status:value==="Delivered"?"Completed":active.status,deliveryDate:value==="Scheduled"?(active.deliveryDate||"To be confirmed"):active.deliveryDate,updated:"Just now"});notify(`${collection?"Collection":"Delivery"} status updated to ${value} in the demonstration.`);};
  return <div className="workflow-view"><div className="workflow-record-selector"><div><span className="subtle-label">SELECT TRANSACTION</span><h2>{collection?"Personal collection management":"Personal delivery management"}</h2></div><select value={active.id} onChange={e=>setSelected(e.target.value)}>{transactions.map(tx=><option key={tx.id} value={tx.id}>{tx.ref} · {tx.title}</option>)}</select></div><div className="workflow-grid"><section className="admin-panel workflow-record-panel"><div className="panel-head"><div><span className="subtle-label">{collection?"COLLECTION RECORD":"DELIVERY RECORD"}</span><h2>{active.ref}</h2></div><StatusBadge>{status}</StatusBadge></div><div className="workflow-good"><img src={collection?"/images/collection-watch.jpg":"/images/prestige-hero.jpg"} alt="Demonstration image of high-value goods"/><div><span className="subtle-label">GOODS</span><h3>{active.title}</h3><p>{active.description}</p><div className="workflow-party"><UserRound size={15}/>{collection?"Seller":"Buyer"} · {collection?active.seller:active.buyer}</div></div></div><div className="workflow-record-facts"><div><span>{collection?"COLLECTION":"DELIVERY"} DATE</span><strong>{collection?active.collectionDate||"Not scheduled":active.deliveryDate||"Not scheduled"}</strong></div><div><span>{collection?"COLLECTION":"DELIVERY"} LOCATION</span><strong>[Location placeholder]</strong></div><div><span>TRANSACTION VALUE</span><strong>{money(active.value)}</strong></div></div><label className="field">{collection?"Collection":"Delivery"} notes<textarea rows={3} value={note} onChange={e=>setNote(e.target.value)} placeholder="Add an operational note to the demonstration record…"/></label><div className="workflow-action-row"><label className="field">Update status<select value={status} onChange={e=>saveStatus(e.target.value)}>{statusOptions.map(option=><option key={option}>{option}</option>)}</select></label><Button onClick={()=>notify(note?"Operational note saved to this demo record.":"Add a note before saving.")} icon={Check}>Save notes</Button></div></section>
      <aside className="workflow-side"><section className="admin-panel"><span className="subtle-label">{collection?"COLLECTION":"DELIVERY"} MILESTONES</span><h3>Operational progress</h3><div className="workflow-milestones">{(collection?["Date agreed","Arrangements confirmed","Goods collected","Condition documented"]:["Delivery planned","Route confirmed","Goods in transit","Delivery completed"]).map((item,i)=><div className={`workflow-milestone ${i<(status==="Collected"||status==="Delivered"?4:status==="Scheduled"||status==="Collection Arranged"?2:1)?"done":""}`} key={item}><span>{i<(status==="Collected"||status==="Delivered"?4:status==="Scheduled"||status==="Collection Arranged"?2:1)?<Check size={11}/>:String(i+1).padStart(2,"0")}</span><strong>{item}</strong><small>{i===0?"Coordination status":i===1?"Recorded by administrator":"Pending update"}</small></div>)}</div></section><section className="admin-panel upload-panel"><span className="subtle-label">PHOTOGRAPHIC RECORD</span><h3>Add {collection?"collection":"delivery"} photographs</h3><p>Upload controls are shown as a local preview only; no file is transferred.</p><label className="admin-upload-tile"><Upload size={18}/><span>Choose photographs</span><input type="file" accept="image/*" multiple onChange={e=>{const count=e.target.files?.length||0;if(count)notify(`${count} photo${count>1?"s":""} selected for local preview.`);}}/></label><div className="upload-meta"><Camera size={14}/>Photographs · transaction record</div></section></aside></div></div>;
}

function VerificationView({notify}:{notify:NoticeFn}) {
  const [outcome,setOutcome]=useState("Awaiting review");
  const [notes,setNotes]=useState("");
  const [zoom,setZoom]=useState("");
  const [sellerFile,setSellerFile]=useState("Seller reference · sample");
  const [collectionFile,setCollectionFile]=useState("Collection record · sample");
  return <div className="verification-workspace"><div className="verification-heading"><div><span className="subtle-label">CONDITION COMPARISON · PE-26041</span><h2>Review the goods, side by side.</h2><p>Compare seller-supplied photographs with the personally managed collection record.</p></div><span className="demo-tag">SAMPLE PHOTOGRAPHS</span></div><Notice tone="gold" icon={Camera}>Images are illustrative sample content only. The comparison outcome is a demonstration record, not an independent authentication.</Notice><div className="verification-comparison"><PhotoSet title="Seller supplied photographs" label="BEFORE COLLECTION" image="/images/prestige-hero.jpg" fileName={sellerFile} date="11 June 2026 · 15:42" onZoom={setZoom} onUpload={(name)=>{setSellerFile(name);notify(`${name} selected as a demonstration reference image.`);}}/><div className="compare-middle"><span>VS</span><i/></div><PhotoSet title="Collection photographs" label="AT COLLECTION" image="/images/collection-watch.jpg" fileName={collectionFile} date="17 June 2026 · 11:18" onZoom={setZoom} onUpload={(name)=>{setCollectionFile(name);notify(`${name} selected as a demonstration collection image.`);}}/></div><div className="verification-lower-grid"><section className="admin-panel verification-outcome"><span className="subtle-label">COMPARISON OUTCOME</span><h3>Record an administrator review</h3><label className="field">Review status<select value={outcome} onChange={e=>setOutcome(e.target.value)}><option>Awaiting review</option><option>Matches description</option><option>Further review required</option><option>Discrepancy identified</option></select></label><label className="field">Verification comments<textarea value={notes} onChange={e=>setNotes(e.target.value)} rows={4} placeholder="Record condition notes, comparison observations or next steps…"/></label><div className="verification-save-row"><span>Outcome is stored in demo state only.</span><Button onClick={()=>notify(`Verification updated: ${outcome.toLowerCase()}${notes?". Notes saved.":"."}`)} icon={Check}>Save review</Button></div></section><section className="admin-panel verification-checklist"><span className="subtle-label">REVIEW CHECKLIST</span><h3>Documentation to consider</h3>{[["Original seller photographs",true],["Collection photographs",true],["Condition notes",false],["Supporting documents",false]].map(([label,done])=><div className="review-check-row" key={String(label)}><span className={done?"review-check done":"review-check"}>{done&&<Check size={12}/>}</span><span>{label as string}</span><small>{done?"Available":"To review"}</small></div>)}<StatusBadge>{outcome}</StatusBadge></section></div>{zoom&&<div className="image-modal" role="dialog" aria-modal="true" aria-label="Photograph preview" onClick={()=>setZoom("")}><button className="image-modal-close" type="button" aria-label="Close image preview"><X size={20}/></button><img src={zoom} alt="Enlarged demonstration photograph"/></div>}</div>;
}

function PhotoSet({title,label,image,fileName,date,onZoom,onUpload}:{title:string;label:string;image:string;fileName:string;date:string;onZoom:(src:string)=>void;onUpload:(name:string)=>void}) {
  return <section className="photo-set"><div className="photo-set-heading"><div><span className="comparison-label">{label}</span><h3>{title}</h3></div><span className="photo-set-count">01</span></div><button type="button" className="photo-zoom" aria-label={`Preview ${title}`} onClick={()=>onZoom(image)}><img src={image} alt={title}/><span><ImageIcon size={15}/> Click to enlarge</span></button><div className="photo-meta"><span className="photo-meta-icon"><ImageIcon size={16}/></span><span><strong>{fileName}</strong><small>{date}</small></span><button type="button" className="photo-ellipsis" onClick={()=>onZoom(image)} aria-label="Open photo"><ArrowUpRight size={15}/></button></div><label className="photo-upload-button"><Upload size={15}/> Add comparison image<input type="file" accept="image/*" onChange={e=>{const file=e.target.files?.[0];if(file)onUpload(file.name);}}/></label></section>;
}

function EscrowView({transactions,update,notify}:{transactions:Transaction[];update:(id:string,patch:Partial<Transaction>)=>void;notify:NoticeFn}) {
  const [activeId,setActiveId]=useState(transactions[0]?.id||"");
  const active=transactions.find(item=>item.id===activeId)||transactions[0];
  const [reference,setReference]=useState("ESC-REF-••••");
  const [notes,setNotes]=useState("");
  const stages=["Awaiting buyer payment","Payment processing","Funds held by escrow provider","Goods collection","Delivery coordination","Release instruction submitted","Escrow provider processing","Transaction completed"];
  const [displayStatus,setDisplayStatus]=useState(active?.escrow||stages[0]);
  useEffect(()=>{if(active)setDisplayStatus(active.escrow);},[active?.id,active?.escrow]);
  if(!active)return <div className="admin-panel">No transactions available.</div>;
  const save=()=>{update(active.id,{escrow:displayStatus,updated:"Just now"});notify(`Escrow coordination status recorded as “${displayStatus}”. No funds were moved.`);};
  return <div className="escrow-admin-view"><Notice tone="green" icon={ShieldCheck}><strong>Funds are managed by an independent third-party escrow provider. Prestige Exchange does not hold buyer sale proceeds.</strong><br/>This interface records coordination information only. It does not connect to a bank, receive funds, hold funds or release funds.</Notice><div className="escrow-select-row"><div><span className="subtle-label">TRANSACTION</span><h2>Escrow coordination</h2></div><select value={active.id} onChange={e=>{setActiveId(e.target.value);const selected=transactions.find(tx=>tx.id===e.target.value);if(selected)setDisplayStatus(selected.escrow);}}>{transactions.map(tx=><option value={tx.id} key={tx.id}>{tx.ref} · {tx.title}</option>)}</select></div><div className="escrow-admin-grid"><section className="admin-panel escrow-timeline-panel"><div className="panel-head"><div><span className="subtle-label">VISUAL STATUS TIMELINE</span><h2>{active.ref}</h2></div><span className="demo-tag">COORDINATION ONLY</span></div><div className="escrow-full-timeline">{stages.map((stage,i)=>{const currentIndex=stages.indexOf(displayStatus);const done=i<currentIndex;const current=i===currentIndex;return <div key={stage} className={`escrow-full-step ${done?"done":""} ${current?"current":""}`}><span className="escrow-full-dot">{done?<Check size={12}/>:String(i+1).padStart(2,"0")}</span><span className="escrow-full-stage"><strong>{stage}</strong><small>{i===2||i>=5?"Independent provider status · illustrative":"Prestige Exchange coordination record"}</small></span>{current&&<span className="current-tag">CURRENT DISPLAY</span>}</div>;})}</div></section><aside className="escrow-admin-side"><section className="admin-panel escrow-update-panel"><span className="subtle-label">ADMINISTRATOR ENTRY</span><h3>Update displayed status</h3><label className="field">Escrow coordination status<select value={displayStatus} onChange={e=>setDisplayStatus(e.target.value)}>{stages.map(item=><option key={item}>{item}</option>)}</select></label><label className="field">Provider reference (if applicable)<input value={reference} onChange={e=>setReference(e.target.value)} placeholder="Third-party reference"/></label><label className="field">Internal coordination notes<textarea rows={3} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Add an administrator note…"/></label><Button onClick={save} icon={Check}>Record coordination status</Button><button className="escrow-release-note" type="button" onClick={()=>notify("Only the independent escrow provider can process funds. No release instruction was sent.")}><FileCheck2 size={15}/>Record that a release instruction was submitted</button><small className="reference-caption">Ref: {reference||"Not supplied"} · Private admin record</small></section><section className="admin-panel"><span className="subtle-label">STATUS HISTORY</span><h3>Recent coordination notes</h3><div className="escrow-history-item"><span/><div><strong>{active.escrow}</strong><small>{active.updated} · Demonstration record</small></div></div><div className="escrow-history-item"><span/><div><strong>Transaction record created</strong><small>12 June 2026 · Initial setup</small></div></div></section></aside></div></div>;
}

function DocumentsView({transactions,notify}:{transactions:Transaction[];notify:NoticeFn}) {
  const [accepted,setAccepted]=useState(false);
  const [uploaded,setUploaded]=useState("");
  const [category,setCategory]=useState("All categories");
  const rows=[
    ["Buyer transaction agreement","PE-26041","Buyer agreement","Administrator","18 Jun 2026","Awaiting acknowledgement"],
    ["Seller transaction agreement","PE-26041","Seller agreement","Administrator","18 Jun 2026","Accepted · 18 Jun"],
    ["Condition photographs — original","PE-26041","Transaction documents","Seller","17 Jun 2026","On file"],
    ["Collection condition record","PE-26032","Collection records","Administrator","17 Jun 2026","On file"],
    ["Delivery confirmation","PE-26019","Delivery records","Administrator","10 Jun 2026","Completed"],
    ["Identity / verification checklist","PE-26038","Identity / verification","Administrator","12 Jun 2026","Review required"],
  ];
  const categories=["All categories",...Array.from(new Set(rows.map(row=>row[2])))];
  const visible=category==="All categories"?rows:rows.filter(row=>row[2]===category);
  return <div className="documents-view"><div className="documents-toolbar"><div><span className="subtle-label">PRIVATE RECORDS</span><h2>Document management</h2><p>Documents are grouped by transaction and reviewed by the administrator.</p></div><label className="admin-upload-button"><Upload size={16}/> Upload document<input type="file" onChange={e=>{const file=e.target.files?.[0];if(file){setUploaded(file.name);notify(`${file.name} selected. No document was sent or stored.`);}}}/></label></div><div className="admin-panel document-library"><div className="document-library-toolbar"><div className="library-count"><FolderOpen size={17}/><span><strong>{visible.length} documents</strong><small>Across {transactions.length} sample transactions</small></span></div><label className="filter-select"><span>CATEGORY</span><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(item=><option key={item}>{item}</option>)}</select><ChevronDown size={14}/></label></div><div className="table-scroll"><table className="admin-table documents-table"><thead><tr><th>DOCUMENT</th><th>RELATED TRANSACTION</th><th>CATEGORY</th><th>UPLOADED BY</th><th>DATE</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{visible.map(row=><tr key={row[0]}><td><span className="document-name-cell"><span className="doc-type-icon"><FileText size={17}/></span><strong>{row[0]}</strong></span></td><td><strong>{row[1]}</strong></td><td>{row[2]}</td><td>{row[3]}</td><td>{row[4]}</td><td><StatusBadge>{row[5]}</StatusBadge></td><td><button className="text-button" type="button" onClick={()=>notify(`${row[0]} preview opened. This is sample content.`)}>View / download <ArrowUpRight size={14}/></button></td></tr>)}</tbody></table></div><div className="document-library-foot"><span>Upload selection: <strong>{uploaded||"No local file selected"}</strong></span><span>Demo records · files are not transferred</span></div></div><div className="document-acceptance-grid"><section className="admin-panel"><span className="subtle-label">DOCUMENT ACKNOWLEDGEMENT</span><h3>Record agreement acknowledgement</h3><div className="acceptance-doc-card"><span className="doc-type-icon"><FileCheck2 size={18}/></span><div><strong>Buyer transaction agreement</strong><small>PE-26041 · Version 1.0 · 18 June 2026</small></div><StatusBadge>{accepted?"Acknowledged":"Awaiting acknowledgement"}</StatusBadge></div><label className="acceptance-box"><input type="checkbox" checked={accepted} onChange={e=>setAccepted(e.target.checked)}/><span><strong>I confirm the document has been reviewed for demonstration purposes.</strong><small>This is a simulated acknowledgement and is not a legal acceptance.</small></span></label><div className="acceptance-action-row"><span>{accepted?`Recorded ${new Date().toLocaleString("en-GB",{dateStyle:"medium",timeStyle:"short"})}`:"No acknowledgement recorded"}</span><Button onClick={()=>notify(accepted?"Document acknowledgement recorded in the demo.":"Please select the acknowledgement box first.")} icon={Check}>Record acknowledgement</Button></div></section><section className="admin-panel"><span className="subtle-label">DOCUMENT HISTORY</span><h3>Acceptance history</h3><div className="history-record"><span className="history-dot"/><div><strong>Seller transaction agreement</strong><small>Seller · Version 1.0 · 18 June 2026, 14:12</small></div><StatusBadge>Accepted</StatusBadge></div><div className="history-record"><span className="history-dot pending"/><div><strong>Buyer transaction agreement</strong><small>{accepted?"Administrator demo · Just now":"Awaiting acknowledgement"}</small></div><StatusBadge>{accepted?"Acknowledged":"Pending"}</StatusBadge></div></section></div></div>;
}

function NotificationsView({notify}:{notify:NoticeFn}) {
  const [selected,setSelected]=useState("Buyer invitation");
  const [marked,setMarked]=useState(false);
  const templates=["Buyer invitation","Seller invitation","Transaction update","Collection notification","Delivery notification"];
  const previewText:Record<string,string>={"Buyer invitation":"You have been invited to view your private Prestige Exchange transaction. Use the personal invitation link below to review the relevant information and next steps.","Seller invitation":"A private transaction has been established by Prestige Exchange. Your secure-looking invitation link provides access to the seller information relevant to this exchange.","Transaction update":"There is a new update to your private transaction. Sign in to your Prestige Exchange portal to review the latest status and activity.","Collection notification":"Your collection arrangements have been updated. Please review the date and coordination notes in your private transaction portal.","Delivery notification":"The delivery plan for your exchange has been updated. Further details are available in your private portal."};
  return <div className="notifications-view"><div className="notification-intro"><div><span className="subtle-label">COMMUNICATION CENTRE</span><h2>Notifications &amp; invitations</h2><p>Prepare clear, individual updates for each participant.</p></div><Button onClick={()=>notify("Compose notification is a visual demonstration only.")} icon={Plus}>Compose update</Button></div><div className="notification-layout"><section className="admin-panel notification-list-panel"><div className="panel-head"><div><span className="subtle-label">RECENT ACTIVITY</span><h3>Notification centre</h3></div><span className="notification-unread">3 unread</span></div>{[["Agreement awaiting acceptance","PE-26041 · Buyer agreement","Today · 10:42",FileCheck2],["Collection scheduled","PE-26041 · Calatrava watch","Today · 09:26",CalendarDays],["Verification updated","PE-26032 · Limited print","Yesterday · 16:08",Camera],["Seller invitation prepared","PE-26038 · Leica M6","17 Jun · 11:05",Mail],["Delivery scheduled","PE-26026 · Cartier clock","16 Jun · 14:30",Truck],["Escrow status updated","PE-26032 · Coordination record","16 Jun · 12:02",CircleDollarSign]].map(([title,sub,time,Icon],i)=>{const I=Icon as LucideIcon;return <button type="button" className={`notification-item ${i<3&&!marked?"unread":""}`} key={String(title)} onClick={()=>{setMarked(true);notify(`${String(title)} opened.`);}}><span className="notification-item-icon"><I size={17}/></span><span><strong>{title as string}</strong><small>{sub as string}</small><em>{time as string}</em></span>{i<3&&!marked&&<i className="notification-dot"/>}</button>;})}</section><section className="admin-panel email-preview-panel"><div className="panel-head"><div><span className="subtle-label">VISUAL PREVIEW ONLY</span><h3>Invitation &amp; update previews</h3></div><span className="demo-tag">NOT SENT</span></div><label className="field">Select a preview<select value={selected} onChange={e=>setSelected(e.target.value)}>{templates.map(item=><option key={item}>{item}</option>)}</select></label><div className="email-window"><div className="email-window-top"><div className="email-window-dots"><i/><i/><i/></div><span>EMAIL PREVIEW · NOT SENT</span></div><div className="email-window-brand"><Logo/></div><div className="email-window-body"><span className="email-overline">A PRIVATE NOTE FROM PRESTIGE EXCHANGE</span><h3>{selected=== "Buyer invitation"?"Your private exchange begins here.":selected=== "Seller invitation"?"A considered exchange, privately managed.":selected=== "Collection notification"?"Collection arrangements updated.":selected=== "Delivery notification"?"Your delivery plan is taking shape.":"An update to your private transaction."}</h3><p>Dear <strong>[First name]</strong>,</p><p>{previewText[selected]}</p><div className="email-reference"><span>TRANSACTION REFERENCE</span><strong>PE-26041</strong></div><button className="email-demo-button" type="button" onClick={()=>notify("This is a simulated invitation link preview. No email has been sent.")}>View your private transaction <ArrowRight size={14}/></button><small className="email-footer-text">This preview is illustrative. No email or invitation has been sent.</small></div></div></section></div></div>;
}

function PeopleView({role,transactions,notify}:{role:"buyers"|"sellers";transactions:Transaction[];notify:NoticeFn}) {
  const people=Array.from(new Map(transactions.map(tx=>{const name=role==="buyers"?tx.buyer:tx.seller;return [name,{name,email:role==="buyers"?tx.buyerEmail:tx.sellerEmail,transaction:tx}]})).values());
  const [query,setQuery]=useState("");
  const filtered=people.filter(p=>`${p.name} ${p.email} ${p.transaction.ref}`.toLowerCase().includes(query.toLowerCase()));
  const title=role==="buyers"?"Private buyers":"Private sellers";
  return <div className="people-view"><div className="people-summary-grid"><div className="admin-stat-card"><div className="admin-stat-top"><span>PARTICIPANTS</span><UsersRound size={17}/></div><strong>{String(people.length+4).padStart(2,"0")}</strong><small>Associated with sample transactions</small></div><div className="admin-stat-card"><div className="admin-stat-top"><span>INVITATIONS PREPARED</span><Mail size={17}/></div><strong>06</strong><small>Previews only · not sent</small></div><div className="admin-stat-card"><div className="admin-stat-top"><span>AWAITING ACTION</span><Clock3 size={17}/></div><strong>03</strong><small>Agreement or requested documents</small></div></div><div className="admin-panel people-table-panel"><div className="panel-head"><div><span className="subtle-label">INDIVIDUAL ACCESS</span><h2>{title}</h2></div><Button variant="outline" onClick={()=>notify(`${role=== "buyers"?"Buyer":"Seller"} records are created within a private transaction.`)} icon={Plus}>Add via transaction</Button></div><div className="table-search people-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={`Search ${role}…`}/></div><div className="people-list">{filtered.map((person,i)=><div className="people-row" key={person.name}><span className={`people-avatar people-avatar-${i%4}`}>{person.name.split(" ").map(v=>v[0]).slice(0,2).join("")}</span><div className="people-name"><strong>{person.name}</strong><small>{person.email}</small></div><div className="people-transaction"><span>RELATED TRANSACTION</span><Link href={`/portal/admin/transaction-detail?ref=${encodeURIComponent(person.transaction.ref)}`}>{person.transaction.ref} · {person.transaction.title}</Link></div><StatusBadge>{i%2===0?"Invitation prepared":"Portal access pending"}</StatusBadge><button className="table-open" type="button" aria-label={`Preview ${role} invitation`} onClick={()=>notify(`${role=== "buyers"?"Buyer":"Seller"} invitation preview opened. No email sent.`)}><ArrowUpRight size={15}/></button></div>)}{filtered.length===0&&<div className="table-empty">No matching records.</div>}</div><div className="privacy-reminder"><ShieldCheck size={16}/><span>Participant access is individually scoped. This administrator directory is a demonstration; buyer and seller accounts are not publicly browsable.</span></div></div></div>;
}

function SettingsView({notify}:{notify:NoticeFn}) {
  const [toggles,setToggles]=useState({collection:true,document:true,escrow:false,updates:true});
  const change=(key:keyof typeof toggles)=>setToggles(current=>({...current,[key]:!current[key]}));
  return <div className="settings-view"><div className="settings-grid"><section className="admin-panel settings-panel"><span className="subtle-label">PLATFORM PREFERENCES</span><h2>Operational settings</h2><p>Demonstration preferences for the managed transaction workspace.</p>{[["collection","Collection reminders","Show a reminder when a collection date needs confirmation."],["document","Document acknowledgement","Highlight agreements awaiting an acknowledgement."],["escrow","Escrow coordination notes","Display a reminder to review provider coordination updates."],["updates","Recent activity digest","Keep recent transaction activity visible on the dashboard."]].map(([key,title,desc])=><div className="setting-row" key={key}><div><strong>{title as string}</strong><small>{desc as string}</small></div><button type="button" role="switch" aria-checked={toggles[key as keyof typeof toggles]} className={`toggle-switch ${toggles[key as keyof typeof toggles]?"on":""}`} onClick={()=>change(key as keyof typeof toggles)}><i/></button></div>)}</section><section className="admin-panel settings-profile-panel"><span className="subtle-label">BUSINESS DETAILS</span><h2>Prestige Exchange</h2><p>Editable placeholders for the public business profile.</p><label className="field">Business email<input defaultValue="[Business email]"/></label><label className="field">Business telephone<input defaultValue="[Business telephone]"/></label><label className="field">Business address<input defaultValue="[Business address]"/></label><Button variant="outline" onClick={()=>notify("Business details saved locally in the demonstration.")} icon={Check}>Save preferences</Button></section></div><Notice tone="gold" icon={ShieldCheck}>Production authentication, access controls and data retention policies require implementation and review before this concept is used with real client information.</Notice></div>;
}

export default function PrestigeExperience() {
  const pathname=usePathname()||"/";
  const segments=pathname.split("/").filter(Boolean);
  const [transactions,setTransactions]=useState<Transaction[]>(initialTransactions);
  const [ready,setReady]=useState(false);
  const [message,setMessage]=useState("");
  const [mobileOpen,setMobileOpen]=useState(false);
  const [selectedRef,setSelectedRef]=useState(initialTransactions[0].ref);
  const notify:NoticeFn=(text)=>{setMessage(text);window.setTimeout(()=>setMessage(""),3600);};
  useEffect(()=>{
    try{
      const saved=window.localStorage.getItem("prestige-demo-transactions");
      if(saved){const parsed=JSON.parse(saved) as Transaction[];if(Array.isArray(parsed)&&parsed.length)setTransactions(parsed);}
      const ref=window.localStorage.getItem("prestige-selected-ref");
      const queryRef=new URLSearchParams(window.location.search).get("ref");
      if(queryRef)setSelectedRef(queryRef);else if(ref)setSelectedRef(ref);
    }catch{/* A malformed local demo record falls back to the examples. */}
    setReady(true);
  },[]);
  useEffect(()=>{if(ready){try{window.localStorage.setItem("prestige-demo-transactions",JSON.stringify(transactions));}catch{/* Demo state remains available for the current session. */}}},[transactions,ready]);
  const updateTransaction=(id:string,patch:Partial<Transaction>)=>setTransactions(current=>current.map(tx=>tx.id===id?{...tx,...patch}:tx));
  const createTransaction=(tx:Transaction)=>setTransactions(current=>[tx,...current]);
  const isPortal=segments[0]==="portal";
  const role=segments[1];
  if(isPortal&&role==="admin"){
    return <><AdminShell section={segments[2]||"dashboard"} subSection={segments[3]||""} transactions={transactions} onCreate={createTransaction} onUpdate={updateTransaction} notify={notify} selectedRef={selectedRef} setSelectedRef={setSelectedRef}/><Toast message={message}/></>;
  }
  if(isPortal&&(role==="buyer"||role==="seller")){
    const clientTransaction=transactions.find(tx=>tx.ref===initialTransactions[0].ref)||initialTransactions[0];
    return <><ClientPortal role={role} transaction={clientTransaction} notify={notify} update={patch=>updateTransaction(clientTransaction.id,patch)}/><Toast message={message}/></>;
  }
  const route=segments[0]||"home";
  const isHome=route==="home";
  let content:ReactNode;
  if(isHome)content=<HomePage/>;
  else if(route==="how-it-works")content=<HowItWorksPage notify={notify}/>;
  else if(route==="about")content=<AboutPage/>;
  else if(route==="contact")content=<ContactPage notify={notify}/>;
  else if(route==="login")content=<AuthPage register={false} notify={notify}/>;
  else if(route==="register")content=<AuthPage register notify={notify}/>;
  else if(route==="terms"||route==="privacy"||route==="cancellation")content=<LegalPage kind={route}/>;
  else content=<HomePage/>;
  return <div className="public-site"><PublicHeader isHome={isHome} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/><main>{content}</main><PublicFooter/><Toast message={message}/></div>;
}
