import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import clsx from 'clsx'
import Image from 'next/image'

import { Hero } from '@/components/Hero'
import { Logo, Logomark } from '@/components/Logo'
import { MobileNavigation } from '@/components/MobileNavigation'
import { Navigation } from '@/components/Navigation'
import { Prose } from '@/components/Prose'
import { Search } from '@/components/Search'
import { ThemeSelector } from '@/components/ThemeSelector'

const navigation = [
  {
    title: 'Introduction',
    links: [
      { title: 'Getting started', href: '/' },
      { title: 'Full Demo', href: '/docs/full-demo' },
    ],
  },
  {
    title: 'Account Management',
    links: [
      { title: 'Managing Users', href: '/docs/user-management' },
      { title: 'SFTP User Sync', href: '/docs/sftp-user-sync' },
      { title: 'Didn\'t Get an Invitation Email?', href: '/docs/invitation-emails' },
      { title: 'Certifications', href: '/docs/certifications' },
      { title: 'Certification Alerts', href: '/docs/alerts' },
      { title: 'Managing Groups', href: '/docs/groups' },
      { title: 'Organization View', href: '/docs/organization' },
      { title: 'Trouble Logging In?', href: '/docs/login-help' },
      { title: 'Merging Accounts', href: '/docs/account-merge' }
    ],
  },
  {
    title: 'Pulse',
    links: [
      { title: 'What Is Pulse', href: '/docs/pulse' },
      { title: 'Set Up Pulse', href: '/docs/pulse/setup' },
      { title: 'Who Can Do What', href: '/docs/pulse/roles' },
      { title: 'My Requirements (Providers)', href: '/docs/pulse/my-requirements' },
    ],
    groups: [
      {
        title: 'Configure',
        links: [
          { title: 'Requirement Kinds', href: '/docs/pulse/requirement-kinds' },
          { title: 'Create and Change Requirements', href: '/docs/pulse/requirements' },
          { title: 'Continuous Series', href: '/docs/pulse/continuous-series' },
          { title: 'Programs', href: '/docs/pulse/programs' },
          { title: 'Groups and Suggested Members', href: '/docs/pulse/groups' },
          { title: 'Employment Dates and People Who Left', href: '/docs/pulse/employment-dates' },
          { title: 'Digest, Report and Reminders', href: '/docs/pulse/notifications' },
        ],
      },
      {
        title: 'Monitor',
        links: [
          { title: 'Statuses', href: '/docs/pulse/statuses' },
          { title: 'Overview', href: '/docs/pulse/overview' },
          { title: 'Roster', href: '/docs/pulse/roster' },
          { title: 'Work a Gap', href: '/docs/pulse/gaps' },
          { title: 'Matrix', href: '/docs/pulse/matrix' },
          { title: 'National Registry Verification', href: '/docs/pulse/national-registry' },
          { title: 'OIG Exclusion Screening', href: '/docs/pulse/screening' },
          { title: 'Exports and Audit Ready Export', href: '/docs/pulse/exports' },
          { title: 'Pulse in the Public API', href: '/docs/pulse/api' },
        ],
      },
    ],
  },
  {
    title: 'Training Management',
    links: [
      { title: 'Creating Classes', href: '/docs/create-class' },
      { title: 'Edit Classes', href: '/docs/edit-class' },
      { title: 'Certificate Templates', href: '/docs/certificate-templates' },
      { title: 'Creating Certificate Layouts', href: '/docs/certificate-layouts' },
      { title: 'Survey Builder', href: '/docs/survey-builder' },
      { title: 'Class Options', href: '/docs/class-options' },
      { title: 'Training Plan Builder', href: '/docs/training-plan-builder' },
      { title: 'Training Plans', href: '/docs/training-plans' },
      { title: 'Class Assignments', href: '/docs/assignments' },
      { title: 'Training Plan Assignments', href: '/docs/assign-training-plans' },
      { title: 'Complete Class for User', href: '/docs/complete-class' },
      { title: 'Import Classes to NREMT', href: '/docs/import-to-nremt' },
      { title: 'Reporting', href: '/docs/reporting' }
    ],
  },
  {
    title: 'Purchasing Prodigy',
    links: [
      { title: 'How is Prodigy Purchased?', href: '/docs/purchase' },
      { title: 'Book a Demo', href: '/docs/bookADemo' }
    ],
  },
  {
    title: 'Single Sign-On',
    links: [
      { title: 'Google Workspace SAML', href: '/docs/google-workspace-saml-sso' },
      { title: 'Okta SAML', href: '/docs/okta-saml-sso' },
      { title: 'Microsoft Entra SAML', href: '/docs/microsoft-entra-saml-sso' },
      { title: 'Other SAML 2.0 Providers', href: '/docs/saml-sso' }
    ],
  },
  {
    title: 'Technical Questions',
    links: [
      { title: 'Try This First', href: '/docs/try-this-first' },
      { title: 'Do you Have an API?', href: '/docs/api' },
      { title: 'Is my Users Data Safe?', href: '/docs/data-safe' },
      { title: 'URL Allow List', href: '/docs/allow_list' },
      { title: 'Network Requirements for IT', href: '/docs/network-requirements' },
      { title: 'Network Troubleshooting', href: '/docs/network-troubleshooting' },
      { title: 'Contact Support', href: '/docs/contactSupport' }
    ],
  },
]

// A section's pages in reading order: its own links, then each group's links.
// Groups are optional subsections rendered under their own subheading.
function sectionLinks(section) {
  return [
    ...section.links,
    ...(section.groups ?? []).flatMap((group) => group.links),
  ]
}

function Header({ navigation }) {
  let [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll, { passive: true })
    }
  }, [])

  return (
    <header
      className={clsx(
        'sticky top-0 z-50 flex flex-wrap items-center justify-between bg-white px-4 py-5 shadow-md shadow-slate-900/5 transition duration-500 dark:shadow-none sm:px-6 lg:px-8',
        isScrolled
          ? 'dark:bg-slate-900/95 dark:backdrop-blur-sm dark:[@supports(backdrop-filter:blur(0))]:bg-slate-900/75'
          : 'dark:bg-transparent'
      )}
    >
      <div className="mr-6 flex lg:hidden">
        <MobileNavigation navigation={navigation} />
      </div>
      <div className="relative flex grow basis-0 items-center">
        <Link href="/" aria-label="Home page">
          <Logomark className="h-9 w-9 lg:hidden" />
          <Logo className="hidden h-12 w-auto lg:block" />
        </Link>
      </div>
      <div className="-my-5 mr-6 sm:mr-8 md:mr-0">
        <Search />
      </div>
      <div className="relative flex basis-0 justify-end gap-6 sm:gap-8 md:grow">
        <ThemeSelector className="relative z-10" />
      </div>
    </header>
  )
}

function useTableOfContents(tableOfContents) {
  let [currentSection, setCurrentSection] = useState(tableOfContents[0]?.id)

  let getHeadings = useCallback((tableOfContents) => {
    return tableOfContents
      .flatMap((node) => [node.id, ...node.children.map((child) => child.id)])
      .map((id) => {
        let el = document.getElementById(id)
        if (!el) return

        let style = window.getComputedStyle(el)
        let scrollMt = parseFloat(style.scrollMarginTop)

        let top = window.scrollY + el.getBoundingClientRect().top - scrollMt
        return { id, top }
      })
  }, [])

  useEffect(() => {
    if (tableOfContents.length === 0) return
    let headings = getHeadings(tableOfContents)
    function onScroll() {
      let top = window.scrollY
      let current = headings[0].id
      for (let heading of headings) {
        if (top >= heading.top) {
          current = heading.id
        } else {
          break
        }
      }
      setCurrentSection(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll, { passive: true })
    }
  }, [getHeadings, tableOfContents])

  return currentSection
}

export default function DefaultLayout({ children, title, tableOfContents }) {
  let router = useRouter()
  let isHomePage = router.pathname === '/'
  let allLinks = navigation.flatMap(sectionLinks)
  let linkIndex = allLinks.findIndex((link) => link.href === router.pathname)
  let previousPage = allLinks[linkIndex - 1]
  let nextPage = allLinks[linkIndex + 1]
  let section = navigation.find((section) =>
    sectionLinks(section).some((link) => link.href === router.pathname)
  )
  let group = section?.groups?.find((group) =>
    group.links.some((link) => link.href === router.pathname)
  )
  let sectionLabel = group ? `${section.title} · ${group.title}` : section?.title
  let currentSection = useTableOfContents(tableOfContents)

  function isActive(section) {
    if (section.id === currentSection) {
      return true
    }
    if (!section.children) {
      return false
    }
    return section.children.findIndex(isActive) > -1
  }

  return (
    <>
      <Header navigation={navigation} />

      {isHomePage && <Hero />}

      <div className="relative mx-auto flex max-w-8xl justify-center sm:px-2 lg:px-8 xl:px-12">
        <div className="hidden lg:relative lg:block lg:flex-none">
          <div className="absolute inset-y-0 right-0 w-[50vw] bg-slate-50 dark:hidden" />
          <div className="absolute top-16 bottom-0 right-0 hidden h-12 w-px bg-linear-to-t from-slate-800 dark:block" />
          <div className="absolute top-28 bottom-0 right-0 hidden w-px bg-slate-800 dark:block" />
          <div className="sticky top-18 -ml-0.5 h-[calc(100vh-4.5rem)] scrollbar-subtle overflow-y-auto overflow-x-hidden py-16 pl-0.5">
            <Navigation
              navigation={navigation}
              className="w-64 pr-8 xl:w-72 xl:pr-16"
            />
          </div>
        </div>
        <div className="min-w-0 max-w-2xl flex-auto px-4 py-16 lg:max-w-none lg:pr-0 lg:pl-8 xl:px-16">
          <article>
            {(title || section) && (
              <header className="mb-9 space-y-1">
                {sectionLabel && (
                  <p className="font-display text-sm font-medium text-cyan-600">
                    {sectionLabel}
                  </p>
                )}
                {title && (
                  <h1 className="font-display text-3xl tracking-tight text-slate-900 dark:text-white">
                    {title}
                  </h1>
                )}
              </header>
            )}
            <Prose>{children}</Prose>
          </article>
          <dl className="mt-12 flex border-t border-slate-200 pt-6 dark:border-slate-800">
            {previousPage && (
              <div>
                <dt className="font-display text-sm font-medium text-slate-900 dark:text-white">
                  Previous
                </dt>
                <dd className="mt-1">
                  <Link
                    href={previousPage.href}
                    className="text-base font-semibold text-slate-500 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-300"
                  >
                    <span aria-hidden="true">&larr;</span> {previousPage.title}
                  </Link>
                </dd>
              </div>
            )}
            {nextPage && (
              <div className="ml-auto text-right">
                <dt className="font-display text-sm font-medium text-slate-900 dark:text-white">
                  Next
                </dt>
                <dd className="mt-1">
                  <Link
                    href={nextPage.href}
                    className="text-base font-semibold text-slate-500 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-300"
                  >
                    {nextPage.title} <span aria-hidden="true">&rarr;</span>
                  </Link>
                </dd>
              </div>
            )}
          </dl>
        </div>
        <div className="hidden xl:sticky xl:top-18 xl:-mr-6 xl:block xl:h-[calc(100vh-4.5rem)] xl:flex-none xl:overflow-y-auto xl:py-16 xl:pr-6 scrollbar-subtle">
          <nav aria-labelledby="on-this-page-title" className="w-56">
            {tableOfContents.length > 0 && (
              <>
                <h2
                  id="on-this-page-title"
                  className="font-display text-sm font-medium text-slate-900 dark:text-white"
                >
                  On this page
                </h2>
                <ol role="list" className="mt-4 space-y-3 text-sm">
                  {tableOfContents.map((section) => (
                    <li key={section.id}>
                      <h3>
                        <Link
                          href={`#${section.id}`}
                          className={clsx(
                            isActive(section)
                              ? 'text-cyan-600'
                              : 'font-normal text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
                          )}
                        >
                          {section.title}
                        </Link>
                      </h3>
                      {section.children.length > 0 && (
                        <ol
                          role="list"
                          className="mt-2 space-y-3 pl-5 text-slate-500 dark:text-slate-400"
                        >
                          {section.children.map((subSection) => (
                            <li key={subSection.id}>
                              <Link
                                href={`#${subSection.id}`}
                                className={
                                  isActive(subSection)
                                    ? 'text-cyan-600'
                                    : 'hover:text-slate-600 dark:hover:text-slate-300'
                                }
                              >
                                {subSection.title}
                              </Link>
                            </li>
                          ))}
                        </ol>
                      )}
                    </li>
                  ))}
                </ol>
              </>
            )}
          </nav>
        </div>
      </div>
    </>
  )
}
