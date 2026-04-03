'use client';
import { useCountdown } from '@/hooks/useCountdown';

export default function CountdownBar() {
  const { days, hours, mins, secs } = useCountdown();
  return (
    <div className="countdown-top">
      <div className="countdown-top__label">
        <i className="ph ph-clock-countdown"></i>
        Offre expire le 30 avril
      </div>
      <div className="countdown-top__units">
        <div className="countdown-top__unit">
          <span className="countdown-top__value">{days}</span>
          <span className="countdown-top__lbl">Jours</span>
        </div>
        <span className="countdown-top__sep">:</span>
        <div className="countdown-top__unit">
          <span className="countdown-top__value">{hours}</span>
          <span className="countdown-top__lbl">Heures</span>
        </div>
        <span className="countdown-top__sep">:</span>
        <div className="countdown-top__unit">
          <span className="countdown-top__value">{mins}</span>
          <span className="countdown-top__lbl">Min</span>
        </div>
        <span className="countdown-top__sep">:</span>
        <div className="countdown-top__unit">
          <span className="countdown-top__value">{secs}</span>
          <span className="countdown-top__lbl">Sec</span>
        </div>
      </div>
    </div>
  );
}
