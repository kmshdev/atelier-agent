import Link from 'next/link'
import { DottedMap } from './DottedMap'

export default function HeroSection() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] border-b border-border mx-auto">
            <h1 className="p-6 text-[42px] lg:px-7 lg:py-8 lg:text-[56px] font-normal text-primary tracking-tight lg:leading-16 leading-12 border-r border-border">
                Docs designed
                <br />
                for <span className="text-blue-600">readers.</span>
            </h1>

            <div className="relative min-h-50 lg:min-h-70 overflow-hidden bg-surface">
                <div className="absolute inset-0">
                    <DottedMap />
                </div>

                <div className="relative z-10 flex flex-col items-center justify-center h-full p-8 lg:p-12 border-t lg:border-t-0 border-border">
                    <p className="max-w-md text-center text-sm text-muted-foreground">
                        Shape the components, themes, and navigation that make
                        published documentation easier to use.
                    </p>
                    <Link
                        href="/docs"
                        className="mt-5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
                    >
                        Explore the docs
                    </Link>
                </div>
            </div>
        </div>
    )
}
