import { useId } from 'react'
import { useTranslation } from '../../../shared/lib/localization'
import RolesView from './RolesView'
import FeaturesView from './FeaturesView'
import RoleFormModalView from './RoleFormModalView'
import RulesView from './RulesView'
import './access.css'

const tabs = [
  { id: 'roles', labelKey: 'accessRoles.tabs.roles' },
  { id: 'features', labelKey: 'accessFeatures.title' },
  { id: 'rules', labelKey: 'accessRules.title' },
]

export default function AccessView({ viewModel }) {
  const { t } = useTranslation()
  const idPrefix = useId()

  const { activeTab, changeTab, roles, features, rules } = viewModel

  function handleTabKeyDown(event, index) {
    let nextIndex

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % tabs.length
        break
      case 'ArrowLeft':
        nextIndex = (index + tabs.length - 1) % tabs.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = tabs.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    changeTab(tabs[nextIndex].id)

    const buttons =
      event.currentTarget.parentElement.querySelectorAll('[role="tab"]')

    buttons[nextIndex]?.focus()
  }

  return (
    <section className="access-page">
      <h1>{t('accessRoles.title')}</h1>

      <div
        role="tablist"
        aria-label={t('accessRoles.tabs.label')}
        className="access-tabs"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            id={`${idPrefix}-${tab.id}-tab`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`${idPrefix}-${tab.id}-panel`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => changeTab(tab.id)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
            className="access-tab"
          >
            {t(tab.labelKey)}
          </button>
        ))}
      </div>

      <div
        id={`${idPrefix}-roles-panel`}
        role="tabpanel"
        aria-labelledby={`${idPrefix}-roles-tab`}
        hidden={activeTab !== 'roles'}
        tabIndex={0}
      >
        <RolesView viewModel={roles} />
      </div>

      <div
        id={`${idPrefix}-features-panel`}
        role="tabpanel"
        aria-labelledby={`${idPrefix}-features-tab`}
        hidden={activeTab !== 'features'}
        tabIndex={0}
      >
        <FeaturesView viewModel={features} />
      </div>

      <div
        id={`${idPrefix}-rules-panel`}
        role="tabpanel"
        aria-labelledby={`${idPrefix}-rules-tab`}
        hidden={activeTab !== 'rules'}
        tabIndex={0}
      >
        <RulesView viewModel={rules} />
      </div>

      <RoleFormModalView
        isOpen={roles.isCreateOpen}
        viewModel={roles.roleForm}
      />
    </section>
  )
}
