import {
    XIcon,
    FileCodeIcon,
    ArrowSquareOutIcon,
} from '@phosphor-icons/react/dist/ssr'
import Link from 'next/link'

export default function DeveloperSection() {
    return (
        <div className="border-r border-border px-6 lg:px-0">
            <div className="border-b border-border">
                <div className="border-r border-border py-2 flex items-center gap-2.5 w-fit px-3">
                    <FileCodeIcon className="text-muted-foreground" size={14} />
                    <span className="font-mono text-sm text-muted-foreground">
                        developers.txt
                    </span>
                    <XIcon size={14} className="text-muted-foreground" />
                </div>
            </div>

            <div className="p-4 pb-12">
                <div className="font-mono text-sm">
                    <div className="flex gap-4">
                        <div className="text-blue-300 select-none text-right w-4">
                            {[1, 2, 3, 4, 5].map((n) => (
                                <div key={n} className="text-xs leading-7">
                                    {n}
                                </div>
                            ))}
                        </div>

                        <div className="flex-1 text-foreground font-medium">
                            <div className="text-xs leading-7">For Devs</div>
                            <div className="flex items-center gap-2 text-xs leading-7">
                                <span className="text-muted-foreground">-</span>
                                <span>Component Library</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs leading-7">
                                <span className="text-muted-foreground">-</span>
                                <span>Code Examples &amp; Best Practices</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs leading-7">
                                <span className="text-muted-foreground">-</span>
                                <span>Tokens</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs leading-7">
                                <span className="text-muted-foreground">-</span>
                                <Link
                                    href="/docs"
                                    className="bg-secondary hover:underline inline-flex items-center gap-1.5 px-1 rounded-md cursor-pointer"
                                >
                                    <span className="underline">
                                        Developer Docs
                                    </span>
                                    <ArrowSquareOutIcon size={12} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
