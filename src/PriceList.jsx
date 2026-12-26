import React from 'react';
import { ArrowRight, CarFront } from 'lucide-react';
import { transferFares, tourGroups, vehicles, formatFare } from './pricing';

function bilingual(value, lang) {
  const other = lang === 'vi' ? 'en' : 'vi';
  return <><strong>{value[lang]}</strong>{value[other] !== value[lang] && <small lang={other}>{value[other]}</small>}</>;
}

function FareTable({ lang, title, rows, tour = false, onBook }) {
  const labels = lang === 'vi' ? ['Tuyến', 'Route'] : ['Route', 'Tuyến'];
  const cols = tour ? vehicles.slice(0, 2) : vehicles;
  return <div className="fare-table-card">
    <h3>{bilingual(title, lang)}</h3>
    <table className="fare-table">
      <thead><tr><th scope="col">{labels[0]} <small>{labels[1]}</small></th>
        {cols.map(v => <th scope="col" key={v.en}>{v[lang]} <small>{v[lang === 'vi' ? 'en' : 'vi']}</small></th>)}
      </tr></thead>
      <tbody>{rows.map(row => {
        const route = tour ? row.route : { vi: `${row.from.vi} ↔ ${row.to.vi}`, en: `${row.from.en} ↔ ${row.to.en}` };
        return <tr key={row.id || row.route.en}>
          <th scope="row">{bilingual(route, lang)}{!tour && <button type="button" className="fare-book" onClick={() => onBook(row)}>{lang === 'vi' ? 'Đặt tuyến' : 'Book route'} <ArrowRight size={14} /></button>}</th>
          {row.fares.map((fare, i) => <td key={i} data-label={`${cols[i][lang]} / ${cols[i][lang === 'vi' ? 'en' : 'vi']}`}>{formatFare(fare)}</td>)}
        </tr>;
      })}</tbody>
    </table>
  </div>;
}

export default function PriceList({ lang, onBook }) {
  const vi = lang === 'vi';
  return <section className="pricing-section" id="pricing"><div className="wrap">
    <div className="eyebrow section-tag"><span />{vi ? 'GIÁ XE GOMIENNAM' : 'GOMIENNAM FARES'}</div>
    <h2>{vi ? 'Bảng giá tuyến xe' : 'Private car price list'}</h2>
    <p className="pricing-intro">{vi ? 'Xem giá theo tuyến và loại xe bằng USD và VND.' : 'Compare routes and vehicle prices in USD and VND.'}</p>
    <FareTable lang={lang} title={{ vi: 'Xe riêng theo tuyến', en: 'Private car transfers by route' }} rows={transferFares} onBook={onBook} />
    <h2 className="tour-heading">{vi ? 'Bảng giá tour & tham quan' : 'Tour & sightseeing prices'}</h2>
    {tourGroups.map(group => <FareTable key={group.title.en} lang={lang} title={group.title} rows={group.rows} tour />)}
    <div className="fare-notes"><CarFront size={21} /><div><h3>{vi ? 'Ghi chú giá tour' : 'Tour price notes'} <small>{vi ? ' / Tour price notes' : ' / Ghi chú giá tour'}</small></h3>
      <ul>
        <li>{vi ? 'Bao gồm xe riêng, tài xế, nhiên liệu và phí cầu đường.' : 'Includes private car, driver, fuel and tolls.'}</li>
        <li>{vi ? 'Chưa bao gồm vé tham quan và bữa ăn.' : 'Entrance tickets and meals are excluded.'}</li>
        <li>{vi ? 'Thời gian thêm 100.000 VND/giờ.' : 'Extra time 100.000 VND/hour.'}</li>
        <li>{vi ? 'Quãng đường thêm 10.000 VND/km.' : 'Extra distance 10.000 VND/km.'}</li>
      </ul>
    </div></div>
    <p className="fare-source">{vi ? 'Nguồn bảng giá tham khảo' : 'Price list reference'} <a href="https://muinetransfers.com/" target="_blank" rel="noopener noreferrer">Mui Ne Transfers</a></p>
  </div></section>;
}
