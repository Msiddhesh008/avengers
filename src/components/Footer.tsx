import { LABELS } from '../constants/labels'

export function Footer() {
  return (
    <footer className="site-footer">
      <p className="site-footer__mark">{LABELS.SITE_TITLE}</p>
      <p>{LABELS.DISCLAIMER}</p>
      <p>{LABELS.PHOTO_CREDIT}</p>
    </footer>
  )
}
