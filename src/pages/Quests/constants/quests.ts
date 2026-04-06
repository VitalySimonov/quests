import type { QuestStatus } from '../components/Quest'
import appStoreRedIcon from '../../../assets/icons/app-store-red.svg'
import shareIcon from '../../../assets/icons/share.svg'
import telegramIcon from '../../../assets/icons/telegram.svg'

export type QuestItem = {
  id: string
  title: string
  description: string
  buttonText: string
  status: QuestStatus
  buttonIcon: string | null
}

export const QUEST_ITEMS: QuestItem[] = [
  {
    id: 'review',
    title: 'Оставь отзыв',
    description:
      'Поделитесь своим мнением о HiroVPN и получите 3 дня VPN бесплатно!',
    buttonText: 'Оставить отзыв',
    status: 'available',
    buttonIcon: null,
  },
  {
    id: 'share-friends',
    title: 'Поделиться с друзьями',
    description: 'Пригласите друга в HiroVPN и получите 1 день VPN бесплатно!',
    buttonText: 'Поделиться',
    status: 'available',
    buttonIcon: shareIcon,
  },
  {
    id: 'likes',
    title: 'Поддержите нас лайками',
    description:
      'Поставьте лайки 5 комментариям, с которыми вы согласны, и мы подарим вам 2 дня VPN бесплатно!',
    buttonText: 'Поддержать',
    status: 'available',
    buttonIcon: appStoreRedIcon,
  },
  {
    id: 'google-maps',
    title: 'Оцени нас в Google картах',
    description: 'Поделись впечатлением и получи 1 день VPN в подарок!',
    buttonText: 'Оценить',
    status: 'available',
    buttonIcon: null,
  },
  {
    id: 'yandex-maps',
    title: 'Оцени нас в Яндекс картах',
    description: 'Поделись впечатлением и получи 1 день VPN в подарок!',
    buttonText: 'Оценить',
    status: 'available',
    buttonIcon: null,
  },
  {
    id: 'tg-channel',
    title: 'Подписаться на TG-канал',
    description:
      'Подпишитесь на канал HiroVPN - получайте новости и апдейты самыми первыми, а так же 1 день VPN бесплатно!',
    buttonText: 'Подписаться',
    status: 'available',
    buttonIcon: telegramIcon,
  },
]
