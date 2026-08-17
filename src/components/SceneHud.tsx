import { LABELS } from '../constants/labels'

interface SceneHudProps {
  alias: string
  variant: 'hero' | 'villain'
}

export function SceneHud({ alias, variant }: SceneHudProps) {
  const action = variant === 'villain' ? LABELS.STAMP_VILLAINS : LABELS.ACTION_HERO

  return (
    <div className="scene-hud" aria-hidden="true">
      <span className="scene-hud__panel scene-hud__panel--tl" />
      <span className="scene-hud__panel scene-hud__panel--tr" />
      <span className="scene-hud__panel scene-hud__panel--bl" />
      <span className="scene-hud__panel scene-hud__panel--br" />
      <p className="scene-hud__action">{action}</p>
      <p className="scene-hud__watermark">{alias}</p>
      <p className="scene-hud__hex">{LABELS.HEX_STRIP}</p>
      {variant === 'villain' ? <span className="scene-hud__wanted">{LABELS.WANTED}</span> : null}
    </div>
  )
}
