import { Dropdown } from 'primereact/dropdown';
import { useTranslation } from 'react-i18next';
const languages=[{label:'English',value:'en'},{label:'العربية',value:'ar'}];
export default function LanguageSwitcher(){
 const {t,i18n}=useTranslation();
 return <Dropdown unstyled className="gov-language" panelClassName="gov-language-panel" appendTo="self"
  aria-label={t('language')} value={i18n.language} options={languages}
  onChange={e=>i18n.changeLanguage(e.value)}
  valueTemplate={option=><span className="gov-language-value"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg> {option?.value.toUpperCase()}</span>}
  itemTemplate={option=><span>{option.label} {option.value===i18n.language?'✓':''}</span>}
  pt={{root:{className:'gov-language-root'},input:{className:'gov-language-label','aria-label':t('language')},hiddenInput:{'aria-label':t('language')},hiddenSelectedMessage:{'aria-hidden':true},trigger:{className:'gov-language-trigger'},panel:{className:'gov-language-panel'},list:{className:'gov-language-list'},item:{className:'gov-language-item'}}}/>;
}
