export type CharacterVariant = 'hero' | 'villain'

export interface Character {
  id: string
  name: string
  alias: string
  age: string
  role: string
  origin: string
  powers: string[]
  bio: string
  image: string
  accentColor: string
}
