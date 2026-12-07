import bridgeDraft from '../../../data/sonderdyb-bridge-working-draft-2026-11-13.json'
import { useI18n } from '../../../shared/i18n/I18nContext'
import { consolidation } from '../constants/alternatives'

export function BridgeDraftEvidence() {
  const { t, language } = useI18n()
  const locale = language === 'da' ? 'da-DK' : 'en-GB'
  const km = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const date = new Intl.DateTimeFormat(locale, {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(bridgeDraft.sourceDate))
  const source = (page: number) => (
    <a href={`${bridgeDraft.sourceUrl}#page=${page}`} target="_blank" rel="noreferrer">
      {t('alternatives.draft.source', { page })} ↗
    </a>
  )

  return (
    <div className="alternatives-details" role="group" aria-labelledby="bridge-draft-title">
      <h3 id="bridge-draft-title">{t('alternatives.draft.title')}</h3>
      <div className="alternatives-table-wrap">
        <table className="alternatives-table">
          <caption>{t('alternatives.draft.caption', { date })}</caption>
          <thead>
            <tr>
              <th scope="col">{t('alternatives.draft.bridge')}</th>
              <th scope="col">{t('alternatives.draft.length')}</th>
              <th scope="col">{t('alternatives.draft.width')}</th>
              <th scope="col">{t('alternatives.draft.clearance')}</th>
            </tr>
          </thead>
          <tbody>
            {bridgeDraft.bridges.map((bridge) => (
              <tr key={bridge.id}>
                <th scope="row">
                  {consolidation.crossingAlternatives.find((item) => item.id === bridge.id)?.title[language]}
                  <br />
                  {source(bridge.sourcePage)}
                </th>
                <td>{km.format(bridge.lengthKm)} km</td>
                <td>{bridge.navigationWidthM} m</td>
                <td>
                  {bridge.navigationClearanceM} m
                  {bridge.clearanceWhenClosed && <><br />{t('alternatives.draft.closed')}</>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="layer-toggle__note">{t('alternatives.draft.noise')} {source(bridgeDraft.noiseSourcePage)}</p>
    </div>
  )
}
