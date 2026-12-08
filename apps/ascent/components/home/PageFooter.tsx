export default function PageFooter() {
    return (
        <footer className="w-full border-t border-border">
            <div className="px-6 pt-16 pb-11">
                <div className="flex flex-col items-start w-full justify-center md:justify-between gap-8 lg:gap-10 text-muted-foreground">
                    <div className="w-full flex items-center justify-center md:justify-between flex-col gap-7">
                        <div className="w-full flex flex-col md:flex-row items-center md:items-end  md:justify-between lg:gap-6">
                            <div className="flex items-baseline gap-3">
                                <span className="text-[32px] lg:text-8xl font-medium leading-27 md:tracking-[-3.84px] text-foreground">
                                    WikiTales
                                </span>
                            </div>
                        </div>
                        <div>
                            <p className="text-xs lg:text-sm text-center font-mono">
                                Design - Documentation - Publishing
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
