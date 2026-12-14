import { setUpAbout } from './about.ts'
import { setUpCrowd, setUpMesh } from './extras.ts'
import { setUpFitText } from './fit-text.ts'
import { setUpHero } from './hero.ts'
import { setUpLab } from './lab.ts'
import { setUpPortal } from './portal.ts'
import { setUpWater } from './water.ts'

export function setUpScenes() {
  setUpHero()
  setUpAbout()
  setUpLab()
  setUpWater()
  setUpPortal()
  setUpCrowd()
  setUpMesh()
  void setUpFitText()
}
