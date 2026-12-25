import Link from "next/link"

// Arcani Content Factory pages (About, Privacy Policy, Terms), kept separate from the iBuildApps pages.
const LOGO = "https://res.cloudinary.com/dip0otvct/image/upload/v1798114650/brand/arcani_content_factory_icon.png"

export const ACF_EMAIL = "arcanicontentfactory@gmail.com"
export const ACF_UPDATED = "25 December 2026"

export function AcfPage({
    title,
    subtitle,
    children,
}: {
    title: string
    subtitle?: string
    children: React.ReactNode
}) {
    return (
        <div className="py-8 md:py-16 bg-background">
            <div className="wrapper max-w-3xl">
                <div className="rounded-xl bg-[#0B2A5C] px-6 py-8 text-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={LOGO} alt="Arcani Content Factory" width={96} height={76} className="mx-auto mb-3" />
                    <p className="text-lg font-bold tracking-wide text-white">ARCANI CONTENT FACTORY</p>
                    <p className="text-xs tracking-[0.2em] text-[#FF8A2A]">AI-POWERED CONTENT STUDIO</p>
                </div>

                <nav className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
                    <Link href="/arcani-content-factory" className="text-[#0B2A5C] hover:text-[#FF8A2A] dark:text-white">About</Link>
                    <Link href="/arcani-content-factory/privacy-policy" className="text-[#0B2A5C] hover:text-[#FF8A2A] dark:text-white">Privacy Policy</Link>
                    <Link href="/arcani-content-factory/terms" className="text-[#0B2A5C] hover:text-[#FF8A2A] dark:text-white">Terms of Service</Link>
                </nav>

                <h1 className="mt-8 text-3xl font-bold text-[#0B2A5C] dark:text-white">{title}</h1>
                {subtitle ? <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p> : null}

                <div className="mt-6 space-y-6 leading-relaxed text-foreground [&_a]:text-[#FF8A2A] [&_a]:underline [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-[#0B2A5C] dark:[&_h2]:text-white [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-6">
                    {children}
                </div>
            </div>
        </div>
    )
}
