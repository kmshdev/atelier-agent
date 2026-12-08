export default function BrandingDivider() {
    return (
        <div className="flex items-center justify-center gap-4 py-5 px-7 border-t border-border border-b">
            <div className="w-7 h-[1.4px] bg-[linear-gradient(270deg,#C9CBCF_0%,rgba(201,203,207,0)_100%)]" />

            <span className="text-sm text-foreground font-mono whitespace-nowrap flex items-center lg:gap-2 gap-1 font-normal">
                Designed for published docs
            </span>

            <div className="w-7 h-[1.4px] bg-[linear-gradient(90deg,#C9CBCF_0%,rgba(201,203,207,0)_100%)]" />
        </div>
    )
}
