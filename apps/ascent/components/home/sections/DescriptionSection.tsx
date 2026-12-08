import Link from 'next/link'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib'
import Circles from './Circles'

/** Small blue dot at border intersections for editorial grid aesthetic */
function BlueDot({ className = '' }: { className?: string }) {
    return (
        <div
            className={cn('absolute w-1.5 h-1.5 bg-blue-600 z-10', className)}
            aria-hidden="true"
        />
    )
}

export default function DescriptionSection() {
    return (
        <div>
            <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] mx-auto">
                <div className="relative overflow-hidden bg-background max-h-120 hidden lg:block">
                    <Circles />
                </div>

                <div className="relative p-6 lg:p-10 lg:border-l border-border">
                    <BlueDot className="-top-0.75 -left-0.75 hidden lg:block" />
                    <BlueDot className="-top-0.75 -right-0.75 hidden lg:block" />
                    <BlueDot className="-bottom-0.75 -left-0.75 hidden lg:block" />
                    <BlueDot className="-bottom-0.75 -right-0.75 hidden lg:block" />
                    <div className="space-y-8">
                        <p className="text-[15px] text-foreground leading-relaxed">
                            Published documentation is part of the product
                            experience. It helps readers find answers,
                            understand concepts, and decide what to do next.
                        </p>

                        <p className="text-[15px] text-foreground leading-relaxed">
                            WikiTales brings content, reusable components,
                            themes, navigation, and examples together so teams
                            can shape documentation as a thoughtful interface,
                            not just a collection of pages.
                        </p>

                        <div className="pt-2">
                            <p className="text-[15px] text-foreground leading-relaxed">
                                Clear structure and familiar interactions help
                                readers focus on the information they need.
                            </p>
                            <p className="text-[15px] text-foreground leading-relaxed">
                                Learn more about{' '}
                                <Link
                                    href={ROUTES.blogWhyWikiTales}
                                    className="text-primary underline underline-offset-4 transition-colors"
                                >
                                    WikiTales
                                </Link>
                                .
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
