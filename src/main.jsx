import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowLeftRight, ArrowRight, CalendarDays, CarFront, Check, ChevronDown, Compass, Copy, Headphones, MapPin, Menu, MessageCircleMore, Navigation, Phone, Route, Sparkles, X } from 'lucide-react';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/be-vietnam-pro/700.css';
import '@fontsource/lora/600.css';
import '@fontsource/lora/600-italic.css';
import './styles.css';
import PriceList from './PriceList';
import { getTransfer, vehicles, formatFare } from './pricing';

const phone = '0706392702';
const embeddedAssets = globalThis.GOMIENNAM_EMBEDDED_ASSETS;
const imageUrl = name => embeddedAssets?.[name] || `/images/${name}`;
const logoUrl = embeddedAssets?.['logo.svg'] || '/logo.svg';
function localToday() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
}
const routes = [
  { id: 'can-tho', fareId: 'hcm-can-tho', vi: 'Cần Thơ', en: 'Can Tho', place: { vi: 'Ninh Kiều, Cần Thơ', en: 'Ninh Kieu, Can Tho' }, region: { vi: 'Miền Tây', en: 'Mekong Delta' }, image: 'floating-market.jpg' },
  { id: 'vung-tau', fareId: 'hcm-vung-tau', vi: 'Vũng Tàu', en: 'Vung Tau', place: { vi: 'Thành phố biển Vũng Tàu', en: 'Vung Tau coastal city' }, region: { vi: 'Miền biển', en: 'Coast' }, image: 'vung-tau.jpg' },
  { id: 'da-lat', fareId: 'hcm-da-lat', vi: 'Đà Lạt', en: 'Da Lat', place: { vi: 'Thành phố ngàn hoa', en: 'The city of flowers' }, region: { vi: 'Cao nguyên', en: 'Highlands' }, image: 'da-lat.jpg' },
  { id: 'mui-ne', fareId: 'hcm-mui-ne', vi: 'Mũi Né', en: 'Mui Ne', place: { vi: 'Phan Thiết, Mũi Né', en: 'Phan Thiet, Mui Ne' }, region: { vi: 'Miền biển', en: 'Coast' }, image: 'mui-ne.jpg' },
  { id: 'nha-trang', fareId: 'hcm-nha-trang', vi: 'Nha Trang', en: 'Nha Trang', place: { vi: 'Thành phố biển Nha Trang', en: 'Nha Trang coastal city' }, region: { vi: 'Miền biển', en: 'Coast' }, image: 'nha-trang.jpg' },
];

const copy = {
  vi: {
    nav: ['Trang chủ', 'Tuyến xe', 'Bảng giá', 'Dịch vụ', 'Câu hỏi'], call: 'Gọi đặt xe',
    brand: 'Xe riêng miền Nam', heroTag: 'DỊCH VỤ XE RIÊNG MIỀN NAM', hero1: 'Hành trình miền Nam,', hero2: 'thảnh thơi hơn.',
    heroText: 'Xe riêng đưa đón tận nơi, kết nối Sài Gòn với những điểm đến tuyệt đẹp trên khắp miền Nam.',
    book: 'Đặt chuyến ngay', explore: 'Khám phá tuyến xe', location: 'TP. Hồ Chí Minh, Việt Nam',
    quick: 'Đặt xe nhanh', quickSub: 'Lên kế hoạch cho chuyến đi của bạn', from: 'Điểm đón', to: 'Điểm đến', date: 'Ngày khởi hành',
    fromPh: 'Nhập điểm đón', toPh: 'Nhập điểm đến', continue: 'Tiếp tục', routesTag: 'ĐIỂM ĐẾN NỔI BẬT', routesTitle: 'Tuyến xe được yêu thích',
    routesSub: 'Chọn một điểm đến và để Gomiennam đồng hành cùng bạn.', all: 'Xem tất cả tuyến', less: 'Thu gọn', featured: 'Nổi bật',
    oneWay: 'Giá một chiều', enquire: 'Liên hệ báo giá', select: 'Đặt tuyến này',
    serviceTag: 'DỊCH VỤ GOMIENNAM', serviceTitle: 'Mỗi chuyến đi đều nhẹ nhàng',
    services: [['Đưa đón tận nơi', 'Hẹn điểm đón và điểm trả phù hợp với lịch trình của bạn.'], ['Xe riêng thoải mái', 'Không gian riêng cho bạn, gia đình và nhóm bạn.'], ['Tư vấn rõ ràng', 'Liên hệ để trao đổi lịch trình và xác nhận giá trước chuyến đi.']],
    faqTag: 'THÔNG TIN HỮU ÍCH', faqTitle: 'Câu hỏi thường gặp',
    faqs: [['Làm thế nào để đặt xe?', 'Chọn tuyến và ngày đi, sau đó điền thông tin chuyến. Bạn có thể sao chép yêu cầu để gửi qua Zalo hoặc gọi 0706392702.'], ['Tôi có thể đón ở địa chỉ riêng không?', 'Bạn có thể nhập địa chỉ đón và trả cụ thể khi tạo yêu cầu. Vui lòng trao đổi với chúng tôi để xác nhận điểm đón.'], ['Xem giá theo loại xe ở đâu?', 'Bảng giá tuyến xe hiển thị giá USD và VND cho xe 4 chỗ, 7 chỗ và Limousine. Tuyến Sài Gòn – Cần Thơ có giá 1.400.000 VND cho xe 4 chỗ.']],
    footer: 'Xe riêng kết nối những điểm đến miền Nam.', contact: 'Liên hệ đặt xe', backTop: 'Về đầu trang',
    modalTitle: 'Yêu cầu đặt xe', modalSub: 'Điền thông tin để gửi yêu cầu qua Zalo.', name: 'Tên của bạn', namePh: 'Nhập họ tên', tel: 'Số điện thoại', telPh: 'Nhập số điện thoại', passengers: 'Số hành khách', note: 'Ghi chú', notePh: 'Giờ đón, hành lý hoặc yêu cầu khác', send: 'Sao chép & mở Zalo', callDirect: 'Gọi trực tiếp', copied: 'Đã sao chép yêu cầu. Dán vào cuộc trò chuyện Zalo để gửi.', manual: 'Hãy sao chép nội dung bên dưới và gửi qua Zalo.', request: 'Yêu cầu đặt xe', close: 'Đóng', menu: 'Mở menu', swap: 'Đổi điểm đón và điểm đến',
    share: 'Chia sẻ qua ứng dụng', shareHint: 'Chọn Zalo và người nhận trong bảng chia sẻ để chuyển nội dung.', shared: 'Đã chuyển nội dung tới ứng dụng đã chọn.', copyAgain: 'Sao chép lại', openZalo: 'Mở Zalo', copyFailed: 'Chưa sao chép được. Chọn nội dung bên dưới để sao chép.',
  },
  en: {
    nav: ['Home', 'Routes', 'Prices', 'Services', 'FAQs'], call: 'Call to book',
    brand: 'Southern Vietnam transfers', heroTag: 'PRIVATE TRANSFERS IN SOUTHERN VIETNAM', hero1: 'Southern journeys,', hero2: 'made effortless.',
    heroText: 'Door-to-door private car transfers connecting Saigon with beautiful destinations across southern Vietnam.',
    book: 'Book a trip', explore: 'Explore routes', location: 'Ho Chi Minh City, Vietnam',
    quick: 'Quick booking', quickSub: 'Plan your next journey', from: 'Pickup', to: 'Destination', date: 'Departure date',
    fromPh: 'Enter pickup location', toPh: 'Enter destination', continue: 'Continue', routesTag: 'FEATURED DESTINATIONS', routesTitle: 'Popular routes',
    routesSub: 'Choose a destination and travel with Gomiennam.', all: 'View all routes', less: 'Show less', featured: 'Featured',
    oneWay: 'One-way fare', enquire: 'Request a quote', select: 'Book this route',
    serviceTag: 'GOMIENNAM SERVICES', serviceTitle: 'An easier way to travel',
    services: [['Door-to-door pickup', 'Arrange pickup and drop-off locations around your plans.'], ['Private comfort', 'Enjoy your own space with family or friends.'], ['Clear communication', 'Discuss your itinerary and confirm the fare before your trip.']],
    faqTag: 'USEFUL INFORMATION', faqTitle: 'Frequently asked questions',
    faqs: [['How do I book a car?', 'Choose a route and date, then enter your trip details. Copy the request to send via Zalo or call 0706392702.'], ['Can I request a specific pickup address?', 'Enter your exact pickup and drop-off addresses in the request. Contact us to confirm your pickup point.'], ['Where can I see vehicle prices?', 'The route price list shows USD and VND fares for 4-seater, 7-seater and limousine vehicles. The Saigon–Can Tho 4-seater fare is 1,400,000 VND.']],
    footer: 'Private transfers connecting southern Vietnam.', contact: 'Contact us', backTop: 'Back to top',
    modalTitle: 'Trip request', modalSub: 'Enter your details to send a request via Zalo.', name: 'Your name', namePh: 'Enter your name', tel: 'Phone number', telPh: 'Enter your phone number', passengers: 'Passengers', note: 'Notes', notePh: 'Pickup time, luggage or other requests', send: 'Copy & open Zalo', callDirect: 'Call directly', copied: 'Request copied. Paste it into your Zalo conversation to send.', manual: 'Copy the details below and send them via Zalo.', request: 'Trip request', close: 'Close', menu: 'Open menu', swap: 'Swap pickup and destination',
    share: 'Share via an app', shareHint: 'Choose Zalo and the recipient in the share sheet to transfer the text.', shared: 'The text was passed to the selected app.', copyAgain: 'Copy again', openZalo: 'Open Zalo', copyFailed: 'Copying failed. Select the text below to copy it.',
  },
};

function Brand({ t, footer = false }) {
  return <a className={`brand ${footer ? 'brand-footer' : ''}`} href="#home" aria-label="Gomiennam — Home">
    <img src={logoUrl} alt="" width="46" height="46" />
    <span><strong>Gomiennam</strong><small>{t.brand}</small></span>
  </a>;
}

function Header({ lang, setLang, t, onBook }) {
  const [menu, setMenu] = useState(false);
  const links = ['home', 'routes', 'pricing', 'services', 'faq'];
  const [active, setActive] = useState(() => window.location.hash.slice(1) || 'home');
  useEffect(() => {
    const update = () => setActive(window.location.hash.slice(1) || 'home');
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  return <><div className="contact-strip" id="home"><div className="wrap contact-strip-inner">
    <div className="strip-contact">
      <a className="strip-icon" href={`https://wa.me/84${phone.slice(1)}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>
      <div className="strip-details"><span><a href={`https://zalo.me/${phone}`} target="_blank" rel="noopener noreferrer">Zalo</a> / <a href={`https://wa.me/84${phone.slice(1)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></span>
        <a className="strip-phone" href={`tel:${phone}`}>+84 706 392 702</a></div>
    </div>
    <button className="strip-book" type="button" onClick={onBook}>{lang === 'vi' ? 'Đặt ngay' : 'Book now'}<ArrowRight size={15} /></button>
  </div></div><header className="site-header">
    <div className="header-inner wrap">
      <Brand t={t} />
      <nav className={menu ? 'nav open' : 'nav'} aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Main navigation'}>
        {links.map((id, i) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={() => setMenu(false)}>{t.nav[i]}</a>)}
      </nav>
      <div className="header-actions">
        <div className="language" aria-label="Language / Ngôn ngữ">
          {['vi', 'en'].map(l => <button key={l} type="button" className={lang === l ? 'chosen' : ''} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
        </div>
        <a className="header-call" href={`tel:${phone}`} aria-label={t.call}><Phone size={17} fill="currentColor" /><span>{t.call}</span></a>
        <button className="menu-toggle" type="button" aria-label={t.menu} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header></>;
}

function Hero({ t, focusBooking }) {
  return <section className="hero">
    <div className="hero-shade" />
    <div className="wrap hero-content">
      <div className="eyebrow hero-eyebrow"><span />{t.heroTag}</div>
      <h1>{t.hero1}<br /><em>{t.hero2}</em></h1>
      <p>{t.heroText}</p>
      <div className="hero-actions">
        <button className="primary hero-book" onClick={focusBooking}>{t.book}<ArrowRight size={19} /></button>
        <a href="#routes" className="hero-link">{t.explore}<ArrowDown size={17} /></a>
      </div>
    </div>
    <div className="hero-location"><MapPin size={16} />{t.location}</div>
  </section>;
}

function BookingBar({ t, trip, setTrip, onContinue, pickupRef }) {
  const update = (key, value) => setTrip(old => ({ ...old, [key]: value, fareId: key === 'date' ? old.fareId : undefined }));
  const today = localToday();
  return <div className="wrap booking-wrap" id="booking">
    <form className="booking-bar" onSubmit={e => { e.preventDefault(); onContinue(); }}>
      <div className="booking-heading"><span className="booking-icon"><Route size={21} /></span><h2>{t.quick}</h2><span className="booking-sub">{t.quickSub}</span></div>
      <div className="booking-fields">
        <label className="field"><span>{t.from}</span><div className="input-shell"><MapPin size={19} /><input ref={pickupRef} required list="places" value={trip.from} placeholder={t.fromPh} onChange={e => update('from', e.target.value)} /></div></label>
        <label className="field"><span>{t.to}</span><div className="input-shell"><Navigation size={18} /><input required list="places" value={trip.to} placeholder={t.toPh} onChange={e => update('to', e.target.value)} /></div></label>
        <label className="field"><span>{t.date}</span><div className="input-shell date-shell"><CalendarDays size={19} /><input required type="date" min={today} value={trip.date} onChange={e => update('date', e.target.value)} /></div></label>
        <button className="primary continue" type="submit">{t.continue}<ArrowRight size={19} /></button>
      </div>
      <datalist id="places"><option value="Sài Gòn" /><option value="Ho Chi Minh City" /><option value="Cần Thơ (Ninh Kiều)" /><option value="Vũng Tàu" /><option value="Đà Lạt" /><option value="Mũi Né" /><option value="Nha Trang" /></datalist>
    </form>
  </div>;
}

function RouteCard({ route, lang, t, onBook }) {
  const price = getTransfer(route.fareId)?.fares[0][1];
  return <article className="route-card">
    <div className="card-image"><img src={imageUrl(route.image)} alt={route.place[lang]} loading="lazy" />
      <span className="region"><Compass size={13} />{route.region[lang]}</span>
      {route.id === 'can-tho' && <span className="featured"><Sparkles size={13} />{t.featured}</span>}
    </div>
    <div className="card-body">
      <h3>{lang === 'vi' ? 'Sài Gòn' : 'Saigon'} <ArrowRight size={19} /> {route[lang]}</h3>
      <p className="card-place"><MapPin size={15} />{route.place[lang]}</p>
      <div className="card-bottom"><div><small>{lang === 'vi' ? 'Xe 4 chỗ' : '4-seater'}</small><strong>{price ? `${new Intl.NumberFormat('vi-VN').format(price)} ₫` : t.enquire}</strong></div>
        <button className="card-arrow" type="button" aria-label={`${t.select} ${route[lang]}`} onClick={() => onBook(route)}><ArrowRight size={20} /></button>
      </div>
    </div>
  </article>;
}

function RoutesSection({ lang, t, onBook }) {
  const [all, setAll] = useState(false);
  return <section className="routes-section wrap" id="routes">
    <div className="section-heading"><div><div className="eyebrow section-tag"><span />{t.routesTag}</div><h2>{t.routesTitle}</h2><p>{t.routesSub}</p></div>
      <button className="outline-btn" type="button" onClick={() => setAll(!all)} aria-expanded={all}>{all ? t.less : t.all}<ArrowRight size={17} className={all ? 'rotate' : ''} /></button>
    </div>
    <div className="route-grid">{(all ? routes : routes.slice(0, 3)).map(r => <RouteCard key={r.id} route={r} lang={lang} t={t} onBook={onBook} />)}</div>
  </section>;
}

function Services({ t }) {
  const icons = [MapPin, CarFront, Headphones];
  return <section className="services-section" id="services"><div className="wrap">
    <div className="eyebrow section-tag"><span />{t.serviceTag}</div><h2>{t.serviceTitle}</h2>
    <div className="service-grid">{t.services.map(([title, desc], i) => { const Icon = icons[i]; return <article className="service-card" key={title}><span><Icon size={24} /></span><h3>{title}</h3><p>{desc}</p></article>; })}</div>
  </div></section>;
}

function FAQ({ t }) {
  return <section className="faq-section wrap" id="faq"><div><div className="eyebrow section-tag"><span />{t.faqTag}</div><h2>{t.faqTitle}</h2></div>
    <div className="faq-list">{t.faqs.map(([q, a]) => <details key={q}><summary>{q}<ChevronDown size={19} /></summary><p>{a}</p></details>)}</div>
  </section>;
}

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" width="23" height="23" fill="none" aria-hidden="true">
    <path d="M20.4 11.6a8.5 8.5 0 0 1-12.7 7.3L3.5 20l1.1-4.1A8.5 8.5 0 1 1 20.4 11.6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="m9 7.6 1.5 2.5-.9 1.1c.7 1.5 1.7 2.4 3.2 3.1l1.1-1 2.5 1.2c-.2 1.4-1.1 2-2.1 2-2.9-.2-6.5-3.2-7-6.3-.2-1.2.4-2.4 1.7-2.6Z" fill="currentColor" />
  </svg>;
}

function ZaloIcon() {
  return <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <path d="M5 3.5h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-8l-5 3v-3H5a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z" fill="currentColor" />
    <text x="12" y="13.4" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="8" fill="#3983ef">Zalo</text>
  </svg>;
}

function ContactWidget({ lang }) {
  const [open, setOpen] = useState(false);
  const widgetRef = useRef(null);
  const toggleRef = useRef(null);
  const label = lang === 'vi' ? 'Liên hệ nhanh' : 'Quick contact';
  useEffect(() => {
    if (!open) return;
    const outside = e => { if (!widgetRef.current?.contains(e.target)) setOpen(false); };
    const escape = e => { if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [open]);
  const methods = [
    { name: 'WhatsApp', className: 'whatsapp', href: `https://wa.me/84${phone.slice(1)}`, icon: <WhatsAppIcon />, external: true },
    { name: 'Zalo Chat', className: 'zalo', href: `https://zalo.me/${phone}`, icon: <ZaloIcon />, external: true },
    { name: 'Hotline', className: 'hotline', href: `tel:${phone}`, icon: <Phone size={20} fill="currentColor" /> },
  ];
  return <aside className="contact-widget" ref={widgetRef} aria-label={label}>
    {open && <div className="contact-panel" id="contact-options">
      <div className="contact-panel-title">{label}</div>
      {methods.map(m => <a key={m.className} className="contact-option" href={m.href} target={m.external ? '_blank' : undefined} rel={m.external ? 'noopener noreferrer' : undefined}>
        <span className={`contact-icon ${m.className}`}>{m.icon}</span><span>{m.name}</span>
      </a>)}
    </div>}
    <button ref={toggleRef} className="contact-toggle" type="button" aria-label={label} aria-expanded={open} aria-controls={open ? 'contact-options' : undefined} onClick={() => setOpen(!open)}>
      {open ? <X size={24} /> : <MessageCircleMore size={26} />}
    </button>
  </aside>;
}

async function copyBookingText(text, dialog) {
  try {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true; }
  } catch {}
  const previous = document.activeElement;
  const input = document.createElement('textarea');
  input.value = text;
  input.setAttribute('readonly', '');
  input.style.cssText = 'position:fixed;left:0;top:0;opacity:0;pointer-events:none';
  (dialog || document.body).appendChild(input);
  input.focus();
  input.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch {}
  input.remove();
  previous?.focus?.();
  return copied;
}

function BookingModal({ lang, t, trip, onClose }) {
  const dialogRef = useRef(null);
  const [details, setDetails] = useState({ name: '', tel: '', passengers: '1', note: '' });
  const [date, setDate] = useState(trip.date || '');
  const [vehicle, setVehicle] = useState('0');
  const [reversed, setReversed] = useState(false);
  const fare = getTransfer(trip.fareId);
  const pickup = reversed ? trip.to : trip.from;
  const destination = reversed ? trip.from : trip.to;
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const canShare = typeof navigator.share === 'function' && (!navigator.canShare || navigator.canShare({ text: 'Gomiennam' }));
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  const change = (key, value) => setDetails(old => ({ ...old, [key]: value }));
  async function send(e) {
    e.preventDefault();
    const vehicleLine = fare ? `\n${lang === 'vi' ? 'Loại xe' : 'Vehicle'}: ${vehicles[Number(vehicle)][lang]} · ${formatFare(fare.fares[Number(vehicle)])}` : '';
    const text = `${t.request} — Gomiennam\n${t.from}: ${pickup}\n${t.to}: ${destination}\n${t.date}: ${date}${vehicleLine}\n${t.name}: ${details.name}\n${t.tel}: ${details.tel}\n${t.passengers}: ${details.passengers}\n${t.note}: ${details.note || '—'}`;
    setMessage(text);
    setStatus('');
    if (e.nativeEvent.submitter?.value === 'share' && canShare) {
      try { await navigator.share({ text }); setStatus(t.shared); }
      catch (error) { if (error.name !== 'AbortError') setStatus(t.manual); }
      return;
    }
    const copying = copyBookingText(text, dialogRef.current);
    window.open(`https://zalo.me/${phone}`, '_blank', 'noopener,noreferrer');
    setStatus(await copying ? t.copied : t.copyFailed);
  }
  return <dialog ref={dialogRef} className="booking-dialog" aria-labelledby="booking-dialog-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="dialog-content"><button className="dialog-close" type="button" aria-label={t.close} onClick={onClose}><X size={21} /></button>
      <span className="booking-icon"><CarFront size={22} /></span><h2 id="booking-dialog-title">{t.modalTitle}</h2><p>{t.modalSub}</p>
      <div className="trip-summary"><Route size={18} /><span>{pickup} <ArrowRight size={14} /> {destination}</span>{fare && <button type="button" className="swap-direction" aria-label={t.swap} title={t.swap} onClick={() => setReversed(!reversed)}><ArrowLeftRight size={17} /></button>}{trip.date && <small>{trip.date}</small>}</div>
      <form onSubmit={send} className="dialog-form">
        {fare && <label className="field"><span>{lang === 'vi' ? 'Loại xe & giá' : 'Vehicle & fare'}</span><select value={vehicle} onChange={e => setVehicle(e.target.value)}>{fare.fares.map((price, i) => <option key={i} value={i}>{vehicles[i][lang]} · {formatFare(price)}</option>)}</select></label>}
        <label className="field"><span>{t.date}</span><input required type="date" min={localToday()} value={date} onChange={e => setDate(e.target.value)} /></label>
        <label className="field"><span>{t.name}</span><input required value={details.name} placeholder={t.namePh} onChange={e => change('name', e.target.value)} /></label>
        <label className="field"><span>{t.tel}</span><input required type="tel" value={details.tel} placeholder={t.telPh} onChange={e => change('tel', e.target.value)} /></label>
        <label className="field"><span>{t.passengers}</span><select value={details.passengers} onChange={e => change('passengers', e.target.value)}>{Array.from({length: 16}, (_, i) => <option key={i+1}>{i+1}</option>)}</select></label>
        <label className="field"><span>{t.note}</span><textarea rows="2" value={details.note} placeholder={t.notePh} onChange={e => change('note', e.target.value)} /></label>
        {canShare && <><button className="primary" type="submit" value="share"><ArrowRight size={17} />{t.share}</button><small className="share-hint">{t.shareHint}</small></>}
        <button className={canShare ? 'share-secondary' : 'primary'} type="submit" value="zalo"><Copy size={17} />{t.send}</button>
      </form>
      {status && <div className="status" role="status"><Check size={17} />{status}</div>}
      {message && <><textarea className="message-copy" readOnly value={message} onFocus={e => e.target.select()} aria-label={t.request} />
        <div className="message-actions"><button className="share-secondary" type="button" onClick={async () => setStatus(await copyBookingText(message, dialogRef.current) ? t.copied : t.copyFailed)}><Copy size={15} />{t.copyAgain}</button>
          <a className="share-secondary" href={`https://zalo.me/${phone}`} target="_blank" rel="noopener noreferrer">{t.openZalo}<ArrowRight size={15} /></a></div></>}
      <a className="direct-call" href={`tel:${phone}`}><Phone size={16} />{t.callDirect} · {phone}</a>
    </div>
  </dialog>;
}

function App() {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('gomiennam-language') === 'en' ? 'en' : 'vi'; } catch { return 'vi'; } });
  const [trip, setTrip] = useState({ from: '', to: '', date: '' });
  const [modalTrip, setModalTrip] = useState(null);
  const pickupRef = useRef(null);
  const t = copy[lang];
  useEffect(() => { document.documentElement.lang = lang; document.title = lang === 'vi' ? 'Gomiennam | Xe riêng miền Nam' : 'Gomiennam | Southern Vietnam Transfers'; try { localStorage.setItem('gomiennam-language', lang); } catch {} }, [lang]);
  function focusBooking() { document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); pickupRef.current?.focus({ preventScroll: true }); }
  function bookRoute(r) { const next = { from: lang === 'vi' ? 'Sài Gòn' : 'Saigon', to: r.id === 'can-tho' ? r.place[lang] : r[lang], date: trip.date, fareId: r.fareId }; setTrip(next); setModalTrip(next); }
  function bookFare(row) { const next = { from: row.from[lang], to: row.to[lang], date: trip.date, fareId: row.id }; setTrip(next); setModalTrip(next); }
  return <><Header lang={lang} setLang={setLang} t={t} onBook={focusBooking} /><main>
    <Hero t={t} focusBooking={focusBooking} />
    <BookingBar t={t} trip={trip} setTrip={setTrip} onContinue={() => setModalTrip({...trip})} pickupRef={pickupRef} />
    <RoutesSection lang={lang} t={t} onBook={bookRoute} /><PriceList lang={lang} onBook={bookFare} /><Services t={t} /><FAQ t={t} />
  </main><footer className="site-footer"><div className="wrap footer-inner"><div><Brand t={t} footer /><p>{t.footer}</p></div><a href={`tel:${phone}`} className="footer-contact"><Phone size={19} />{t.contact} · {phone}</a><a href="#home" className="back-top">{t.backTop} ↑</a></div></footer>
    <ContactWidget lang={lang} />
    {modalTrip && <BookingModal lang={lang} t={t} trip={modalTrip} onClose={() => setModalTrip(null)} />}
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
