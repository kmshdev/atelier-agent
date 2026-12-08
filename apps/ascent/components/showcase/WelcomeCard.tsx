import { cn } from '@/lib/utils/cn'

interface WelcomeCardProps {
    style?: React.CSSProperties
    className?: string
}

export function WelcomeCard({ style, className }: WelcomeCardProps) {
    return (
        <div
            style={style}
            className={cn(
                'flex flex-col items-center justify-center text-center px-8 backdrop-blur-sm',
                className
            )}
        >
            <h1 className="text-2xl font-medium text-foreground mb-2 leading-tight font-manrope italic">
                WikiTales
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed font-manrope">
                A design interface for published documentation.
            </p>
        </div>
    )
}
