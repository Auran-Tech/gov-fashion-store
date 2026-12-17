import { Dropdown } from 'primereact/dropdown';
import { useTranslation } from 'react-i18next';
const languages=[{label:'English',value:'en'},{label:'العربية',value:'ar'}];
export default function LanguageSwitcher(){
 const {t,i18n}=useTranslation();
 return <Dropdown unstyled className="gov-language" panelClassName="gov-language-panel"
  aria-label={t('language')} value={i18n.language} options={languages}
  onChange={e=>i18n.changeLanguage(e.value)}
  valueTemplate={option=><span className="gov-language-value">◎ {option?.value.toUpperCase()}</span>}
  itemTemplate={option=><span>{option.label} {option.value===i18n.language?'✓':''}</span>}
  pt={{root:{className:'gov-language-root'},input:{className:'gov-language-label'},trigger:{className:'gov-language-trigger'},panel:{className:'gov-language-panel'},list:{className:'gov-language-list'},item:{className:'gov-language-item'}}}/>;
}
