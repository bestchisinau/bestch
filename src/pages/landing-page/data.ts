import presImage from '../../assets/board/pres.webp'
import secretaryImage from '../../assets/board/secre.webp'
import vpCompaniesImage from '../../assets/board/vp-cr.webp'
import vpHumanResourcesImage from '../../assets/board/vp-hr.webp'
import vpPublicRelationsImage from '../../assets/board/vp-pr.webp'

import hackathonPhoto from '../../assets/about-us/gallery/about-us-14.webp'
import rubePhoto from '../../assets/about-us/gallery/about-us-9.webp'
import summerCoursePhoto from '../../assets/about-us/gallery/about-us-6.webp'
import bestTalksPhoto from '../../assets/about-us/gallery/about-us-15.webp'
import recruitmentPhoto from '../../assets/about-us/best-chisinau-about-us.webp'
import motivationalPhoto from '../../assets/about-us/gallery/about-us-2.webp'
import internalEventsPhoto from '../../assets/about-us/best-text-group-photo.webp'

// Official contact email & external BEST International URL (required for LBG compliance).
// Fill in the remaining empty strings below when TikTok/YouTube URLs and Board 19
// LinkedIn profiles are ready. Empty links automatically stay hidden or inactive.
export const CONTACT_EMAIL = 'chisinau@BEST-eu.org'
export const BEST_EU_URL = 'https://best.eu.org/'

export type SocialLink = {
  id: 'instagram' | 'facebook' | 'linkedin' | 'tiktok' | 'youtube'
  label: string
  url: string
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/best_chisinau/?hl=en'
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/BEST.Chisinau/'
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/company/best-chisinau/posts/?feedView=all'
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    url: 'https://www.tiktok.com/@best_chisinau'
  },
  {
    id: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/@BESTChisinau'
  }
]

export const INSTAGRAM_URL =
  SOCIAL_LINKS.find((item) => item.id === 'instagram')?.url ?? 'https://www.instagram.com/best_chisinau/'

export type BoardMember = {
  name: string
  roleKey: string
  image: string
  linkedinUrl: string
}

export const BOARD_MEMBERS: BoardMember[] = [
  {
    name: 'Gabriela Bîtca',
    roleKey: 'landing.board.roles.president',
    image: presImage,
    linkedinUrl: ''
  },
  {
    name: 'Alexandru Chirica',
    roleKey: 'landing.board.roles.secretary',
    image: secretaryImage,
    linkedinUrl: ''
  },
  {
    name: 'Alexandru Avram',
    roleKey: 'landing.board.roles.vpCr',
    image: vpCompaniesImage,
    linkedinUrl: ''
  },
  {
    name: 'Valeria Calchei',
    roleKey: 'landing.board.roles.vpHr',
    image: vpHumanResourcesImage,
    linkedinUrl: ''
  },
  {
    name: 'Daniela Cebotari',
    roleKey: 'landing.board.roles.vpPr',
    image: vpPublicRelationsImage,
    linkedinUrl: ''
  }
]

export type HeroPolaroid = {
  id: string
  labelKey: string
  image: string
  rotation: number
  className: string
}

export const HERO_POLAROIDS: HeroPolaroid[] = [
  {
    id: 'hackathon',
    labelKey: 'landing.events.items.hackathon.title',
    image: hackathonPhoto,
    rotation: -9,
    className: 'top-[13%] left-[2%] xl:left-[5%] w-[150px] lg:w-[195px] xl:w-[218px]'
  },
  {
    id: 'rube-goldberg',
    labelKey: 'landing.events.items.rubeGoldberg.title',
    image: rubePhoto,
    rotation: 6,
    className: 'bottom-[14%] left-[4%] xl:left-[7%] w-[148px] lg:w-[190px] xl:w-[214px]'
  },
  {
    id: 'summer-course',
    labelKey: 'landing.hero.summerCourseLabel',
    image: summerCoursePhoto,
    rotation: 7,
    className: 'top-[40%] right-[2%] xl:right-[4%] w-[155px] lg:w-[205px] xl:w-[235px]'
  }
]

export type PrimaryEventConfig = {
  id: string
  fallbackPath: string
  matchPaths: string[]
  matchTitles: string[]
  titleKey: string
  tagKey: string
  descriptionKey: string
}

export const PRIMARY_EVENTS: PrimaryEventConfig[] = [
  {
    id: 'hackathon',
    fallbackPath: '/hackathon',
    matchPaths: ['/hackathon'],
    matchTitles: ['hackathon'],
    titleKey: 'landing.events.items.hackathon.title',
    tagKey: 'landing.events.items.hackathon.tag',
    descriptionKey: 'landing.events.items.hackathon.description'
  },
  {
    id: 'rube-goldberg',
    fallbackPath: '/rube-goldberg',
    matchPaths: ['/rube-goldberg'],
    matchTitles: ['rube goldberg'],
    titleKey: 'landing.events.items.rubeGoldberg.title',
    tagKey: 'landing.events.items.rubeGoldberg.tag',
    descriptionKey: 'landing.events.items.rubeGoldberg.description'
  },
  {
    id: 'curs-sezonier',
    fallbackPath: '/curs-de-vara',
    matchPaths: ['/curs-de-vara', '/curs-sezonier', '/summer-course'],
    matchTitles: ['curs de vară', 'curs de vara', 'curs sezonier', 'summer course'],
    titleKey: 'landing.events.items.seasonalCourse.title',
    tagKey: 'landing.events.items.seasonalCourse.tag',
    descriptionKey: 'landing.events.items.seasonalCourse.description'
  },
  {
    id: 'best-talks',
    fallbackPath: '/best-talks',
    matchPaths: ['/best-talks'],
    matchTitles: ['best talks'],
    titleKey: 'landing.events.items.bestTalks.title',
    tagKey: 'landing.events.items.bestTalks.tag',
    descriptionKey: 'landing.events.items.bestTalks.description'
  },
  {
    id: 'recrutari',
    fallbackPath: '/recrutari',
    matchPaths: ['/recrutari', '/recruitment'],
    matchTitles: ['recrutări', 'recrutari', 'recruitment'],
    titleKey: 'landing.events.items.recruitment.title',
    tagKey: 'landing.events.items.recruitment.tag',
    descriptionKey: 'landing.events.items.recruitment.description'
  }
]

export type StatCardConfig = {
  id: string
  value: number
  suffix: string
  labelKey: string
  variant: 'dark' | 'light' | 'red'
  wide?: boolean
}

export const ABOUT_STATS: StatCardConfig[] = [
  {
    id: 'students',
    value: 9000,
    suffix: '+',
    labelKey: 'landing.about.stats.students',
    variant: 'dark',
    wide: true
  },
  {
    id: 'members',
    value: 3500,
    suffix: '+',
    labelKey: 'landing.about.stats.members',
    variant: 'light'
  },
  {
    id: 'countries',
    value: 29,
    suffix: '',
    labelKey: 'landing.about.stats.countries',
    variant: 'red'
  },
  {
    id: 'groups',
    value: 79,
    suffix: '',
    labelKey: 'landing.about.stats.groups',
    variant: 'dark'
  }
]

export type WorkingGroupConfig = {
  id: string
  labelKey: string
  descriptionKey: string
}

export type DepartmentConfig = {
  id: 'pr' | 'hr' | 'cr'
  code: string
  titleKey: string
  summaryKey: string
  detailKey: string
  highlightsKey: string
  workingGroups?: WorkingGroupConfig[]
}

export const DEPARTMENTS: DepartmentConfig[] = [
  {
    id: 'pr',
    code: 'PR',
    titleKey: 'landing.departments.items.pr.title',
    summaryKey: 'landing.departments.items.pr.summary',
    detailKey: 'landing.departments.items.pr.detail',
    highlightsKey: 'landing.departments.items.pr.highlights',
    workingGroups: [
      {
        id: 'design',
        labelKey: 'landing.departments.items.pr.groups.design.label',
        descriptionKey: 'landing.departments.items.pr.groups.design.description'
      },
      {
        id: 'photo-video',
        labelKey: 'landing.departments.items.pr.groups.photoVideo.label',
        descriptionKey: 'landing.departments.items.pr.groups.photoVideo.description'
      },
      {
        id: 'mass-media',
        labelKey: 'landing.departments.items.pr.groups.massMedia.label',
        descriptionKey: 'landing.departments.items.pr.groups.massMedia.description'
      },
      {
        id: 'it',
        labelKey: 'landing.departments.items.pr.groups.it.label',
        descriptionKey: 'landing.departments.items.pr.groups.it.description'
      }
    ]
  },
  {
    id: 'hr',
    code: 'HR',
    titleKey: 'landing.departments.items.hr.title',
    summaryKey: 'landing.departments.items.hr.summary',
    detailKey: 'landing.departments.items.hr.detail',
    highlightsKey: 'landing.departments.items.hr.highlights'
  },
  {
    id: 'cr',
    code: 'CR',
    titleKey: 'landing.departments.items.cr.title',
    summaryKey: 'landing.departments.items.cr.summary',
    detailKey: 'landing.departments.items.cr.detail',
    highlightsKey: 'landing.departments.items.cr.highlights'
  }
]

export type GallerySlide = {
  id: string
  titleKey: string
  dateKey: string
  image: string
  alt: string
}

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'hackathon',
    titleKey: 'landing.gallery.slides.hackathon.title',
    dateKey: 'landing.gallery.slides.hackathon.date',
    image: hackathonPhoto,
    alt: 'BEST Chișinău Hackathon'
  },
  {
    id: 'seasonal-course',
    titleKey: 'landing.gallery.slides.seasonalCourse.title',
    dateKey: 'landing.gallery.slides.seasonalCourse.date',
    image: summerCoursePhoto,
    alt: 'BEST Chișinău Curs Sezonier'
  },
  {
    id: 'rube-goldberg',
    titleKey: 'landing.gallery.slides.rubeGoldberg.title',
    dateKey: 'landing.gallery.slides.rubeGoldberg.date',
    image: rubePhoto,
    alt: 'BEST Chișinău Rube Goldberg'
  },
  {
    id: 'best-talks',
    titleKey: 'landing.gallery.slides.bestTalks.title',
    dateKey: 'landing.gallery.slides.bestTalks.date',
    image: bestTalksPhoto,
    alt: 'BEST Talks Chișinău'
  },
  {
    id: 'recruitment',
    titleKey: 'landing.gallery.slides.recruitment.title',
    dateKey: 'landing.gallery.slides.recruitment.date',
    image: recruitmentPhoto,
    alt: 'BEST Chișinău Recrutări'
  },
  {
    id: 'motivational',
    titleKey: 'landing.gallery.slides.motivational.title',
    dateKey: 'landing.gallery.slides.motivational.date',
    image: motivationalPhoto,
    alt: 'BEST Chișinău Motivational Weekend'
  },
  {
    id: 'internal',
    titleKey: 'landing.gallery.slides.internal.title',
    dateKey: 'landing.gallery.slides.internal.date',
    image: internalEventsPhoto,
    alt: 'BEST Chișinău Evenimente Interne'
  }
]
