import { LABELS } from '../constants/labels'

export function AvengersHud() {
  return (
    <div className="avengers-hud" aria-hidden="true">
      <span className="avengers-hud__bracket avengers-hud__bracket--tl" />
      <span className="avengers-hud__bracket avengers-hud__bracket--tr" />
      <span className="avengers-hud__bracket avengers-hud__bracket--bl" />
      <span className="avengers-hud__bracket avengers-hud__bracket--br" />
      <div className="avengers-hud__scanlines" />
      <p className="avengers-hud__ticker">{LABELS.HUD_TICKER}</p>
    </div>
  )
}
