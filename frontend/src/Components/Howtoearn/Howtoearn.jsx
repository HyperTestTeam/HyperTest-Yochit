import ReferralIllustration from './ReferralIllustrations';
import './Howtoearn.css';

const journey = [
  ['discover', 'Discover Products', 'Explore eligible products from the Zaylo eCommerce platform.'],
  ['share', 'Share Coupons', 'Share eligible discount coupons with friends and family.'],
  ['save', 'Friends Save', 'Friends apply a valid coupon when purchasing eligible products.'],
  ['earn', 'Earn Commission', 'Commissions depend on qualifying referred purchases and applicable delivery, return and approval conditions.'],
];
export default function HowToEarn() {
  return <section className="zp-section zp-earn" aria-labelledby="earn-title" data-reveal><div className="zp-shell">
    <header className="zp-heading"><h2 id="earn-title">How to Earn with ZayloPe</h2><p>Turn everyday recommendations into earning opportunities.</p></header>
    <ol className="zp-referral-grid">{journey.map(([kind,title,copy],index) => <li className="zp-referral-step" key={kind}>
      <div className="zp-referral-reveal"><article className="zp-referral-card">
        <span className="zp-referral-number">STEP <b>0{index+1}</b></span>
        <div className="zp-referral-visual"><div className="zp-referral-tilt"><ReferralIllustration kind={kind}/></div></div>
        <h3>{title}</h3><p>{copy}</p>
      </article></div>
      {index < journey.length-1 && <span className="zp-referral-connector" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/></svg></span>}
    </li>)}</ol>
  </div></section>;
}
