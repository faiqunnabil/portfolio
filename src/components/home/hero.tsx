import { FitText } from '~/components/fit-text'
import { World } from '~/components/world'
import { site } from '~/site.config'

export function Hero() {
  return (
    <World id="top" tone="sun" stacked>
      <h1 className="sr-only">{site.name}</h1>
      <div className="bands">
        <div className="band">
          <div className="cell w-sun">
            <FitText lines={['MUHAMMAD']} tall />
          </div>
        </div>
        <div className="band duo">
          <div className="cell w-sky">
            <FitText lines={['HAFIZH']} tall />
          </div>
          <p className="cell role w-grape">
            Informatics Engineering student at Universitas Brawijaya
          </p>
        </div>
        <div className="band">
          <div className="cell w-fire">
            <FitText lines={['FAIQUNNABIL']} tall />
          </div>
        </div>
      </div>
    </World>
  )
}
