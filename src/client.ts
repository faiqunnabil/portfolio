import './styles.css'
import { setUpNavigation } from './client/navigation.ts'
import { setUpPreferences } from './client/preferences.ts'
import { setUpWorlds } from './client/worlds.ts'

setUpPreferences()
setUpNavigation()
setUpWorlds()

if (document.querySelector('[data-fit]')) {
  void import('./client/scenes.ts').then(({ setUpScenes }) => setUpScenes())
}
