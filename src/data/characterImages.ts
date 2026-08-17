function localImage(id: string, ext: string): string {
  return `/characters/${id}.${ext}`
}

export const CHARACTER_IMAGES = {
  'iron-man': localImage('iron-man', 'png'),
  'captain-america': localImage('captain-america', 'jpg'),
  thor: localImage('thor', 'png'),
  hulk: localImage('hulk', 'jpg'),
  'black-widow': localImage('black-widow', 'jpg'),
  hawkeye: localImage('hawkeye', 'jpg'),
  'spider-man': localImage('spider-man', 'png'),
  'black-panther': localImage('black-panther', 'png'),
  'doctor-strange': localImage('doctor-strange', 'jpg'),
  'scarlet-witch': localImage('scarlet-witch', 'jpg'),
  'captain-marvel': localImage('captain-marvel', 'jpg'),
  thanos: localImage('thanos', 'png'),
  loki: localImage('loki', 'webp'),
  ultron: localImage('ultron', 'png'),
  hela: localImage('hela', 'jpg'),
  'red-skull': localImage('red-skull', 'png'),
  killmonger: localImage('killmonger', 'jpg'),
  vision: localImage('vision', 'jpg'),
  falcon: localImage('falcon', 'jpg'),
  'winter-soldier': localImage('winter-soldier', 'jpeg'),
  'ant-man': localImage('ant-man', 'jpg'),
  wasp: localImage('wasp', 'jpg'),
  'war-machine': localImage('war-machine', 'png'),
} as const

export const MARVEL_RED = '#EC1D24'
export const MARVEL_RED_DARK = '#A0151A'
export const MARVEL_RED_BRIGHT = '#FF3B43'
