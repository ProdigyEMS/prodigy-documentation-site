import Link from 'next/link'
import { useRouter } from 'next/router'
import clsx from 'clsx'

function NavLink({ link }) {
  let router = useRouter()

  return (
    <li className="relative">
      <Link
        href={link.href}
        className={clsx(
          'block w-full pl-3.5 before:pointer-events-none before:absolute before:-left-1 before:top-1/2 before:h-1.5 before:w-1.5 before:-translate-y-1/2 before:rounded-full',
          link.href === router.pathname
            ? 'font-semibold text-cyan-600 before:text-cyan-600'
            : 'text-slate-500 before:hidden before:bg-slate-300 hover:text-slate-600 hover:before:block dark:text-slate-400 dark:before:bg-slate-700 dark:hover:text-slate-300'
        )}
      >
        {link.title}
      </Link>
    </li>
  )
}

const linkListClassName =
  'mt-2 space-y-2 border-l-2 border-slate-100 dark:border-slate-800 lg:mt-4 lg:space-y-4 lg:border-slate-200'

export function Navigation({ navigation, className }) {
  return (
    <nav className={clsx('text-base lg:text-sm', className)}>
      <ul role="list" className="space-y-9">
        {navigation.map((section) => (
          <li key={section.title}>
            <h2 className="font-display font-medium text-slate-900 dark:text-white">
              {section.title}
            </h2>
            <ul role="list" className={linkListClassName}>
              {section.links.map((link) => (
                <NavLink key={link.href} link={link} />
              ))}
            </ul>
            {section.groups?.map((group) => (
              <div key={group.title} className="mt-5 lg:mt-6">
                <h3 className="pl-3.5 font-display text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                  {group.title}
                </h3>
                <ul role="list" className={linkListClassName}>
                  {group.links.map((link) => (
                    <NavLink key={link.href} link={link} />
                  ))}
                </ul>
              </div>
            ))}
          </li>
        ))}
      </ul>
    </nav>
  )
}
