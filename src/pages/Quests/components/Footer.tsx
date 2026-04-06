import type { ReactNode } from 'react'
import iosIcon from '../../../assets/icons/ios.svg'
import googlePlayIcon from '../../../assets/icons/google-play.svg'
import androidIcon from '../../../assets/icons/android.svg'
import windowsIcon from '../../../assets/icons/windows.svg'
import macosIcon from '../../../assets/icons/macos.svg'
import linuxIcon from '../../../assets/icons/linux.svg'
import sbpIcon from '../../../assets/icons/sbp.svg'
import sberpayIcon from '../../../assets/icons/sberpay.svg'
import tinkoffPayIcon from '../../../assets/icons/t-bank.svg'
import bankCardIcon from '../../../assets/icons/bank-card.svg'
import bitcoinIcon from '../../../assets/icons/bitcoin.svg'
import telegramIcon from '../../../assets/icons/telegram.svg'
import hipoLogo from '../../../assets/icons/hipo.svg'
import type { FooterColumnLink } from '../../../implemintation/types/FooterColumnLink'

const FOOTER_NAV_LINKS: FooterColumnLink[] = [
  { text: 'FAQ', href: '#faq', icon: null },
  { text: 'Тарифы', href: '#tariffs', icon: null },
  { text: 'Блог', href: '#blog', icon: null },
  { text: 'Роутеры', href: '#routers', icon: null },
  { text: 'Партнёрам', href: '#partners', icon: null },
  { text: 'Аккаунт', href: '#account', icon: null },
]

const FOOTER_DOWNLOAD_LINKS: FooterColumnLink[] = [
  { text: 'IOS', href: '#download-ios', icon: iosIcon },
  { text: 'Android', href: '#download-android', icon: googlePlayIcon },
  { text: 'Android TV', href: '#download-android-tv', icon: androidIcon },
  { text: 'Windows', href: '#download-windows', icon: windowsIcon },
  { text: 'Mac Os', href: '#download-macos', icon: macosIcon },
  { text: 'Linux', href: '#download-linux', icon: linuxIcon },
]

const FOOTER_PAYMENT_LINKS: FooterColumnLink[] = [
  { text: 'СБП', href: '#pay-sbp', icon: sbpIcon },
  { text: 'Sberpay', href: '#pay-sberpay', icon: sberpayIcon },
  { text: 'Tinkoff Pay', href: '#pay-tinkoff', icon: tinkoffPayIcon },
  { text: 'Банковская карта', href: '#pay-card', icon: bankCardIcon },
  { text: 'Криптовалюта', href: '#pay-crypto', icon: bitcoinIcon },
]


function FooterIcon({ src, className }: { src: string; className?: string }) {
  return <img src={src} alt="" className={className} decoding="async" />
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="site-footer__link">
      {children}
    </a>
  )
}

function FooterIconRow({ item, iconClass }: { item: FooterColumnLink; iconClass: string }) {
  if (item.icon === null) return null
  return (
    <li>
      <a href={item.href} className="site-footer__row site-footer__row--link">
        <span className="site-footer__row-icon" aria-hidden>
          <FooterIcon src={item.icon} className={iconClass} />
        </span>
        <span className="site-footer__row-label">{item.text}</span>
      </a>
    </li>
  )
}

export function Footer() {
  const iconClass = 'site-footer__icon site-footer__icon--img'

  return (
    <footer className="site-footer">
        <div className="site-footer__cols">
          <div className="site-footer__col">
            <div className="site-footer__brand">
              <img src={hipoLogo} alt="HIPO VPN" className="site-footer__brand-logo" width={65} height={24} decoding="async" />
            </div>
            <nav className="site-footer__nav" aria-label="Навигация">
              <ul className="site-footer__list">
                {FOOTER_NAV_LINKS.map((item) => (
                  <li key={item.text}>
                    <FooterLink href={item.href}>{item.text}</FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Скачать</h3>
            <ul className="site-footer__list site-footer__list--rows">
              {FOOTER_DOWNLOAD_LINKS.map((item) => (
                <FooterIconRow key={item.text} item={item} iconClass={iconClass} />
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Способы оплаты</h3>
            <ul className="site-footer__list site-footer__list--rows">
              {FOOTER_PAYMENT_LINKS.map((item) => (
                <FooterIconRow key={item.text} item={item} iconClass={iconClass} />
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Поддержка 24/7</h3>
            <a href="https://t.me/" className="site-footer__telegram" target="_blank" rel="noreferrer">
              <span className="site-footer__telegram-text">Telegram</span>
                <FooterIcon src={telegramIcon} className="site-footer__telegram-icon" />
            </a>
            <ul className="site-footer__list site-footer__list--legal">
              <li>
                <FooterLink href="#offer">Публичная оферта</FooterLink>
              </li>
              <li>
                <FooterLink href="#terms">Пользовательское соглашение</FooterLink>
              </li>
            </ul>
          </div>
        </div>

        <span className="site-footer__copyright">
          © 2025 Wolle Development Limited. Все права защищены.
        </span>
    </footer>
  )
}
