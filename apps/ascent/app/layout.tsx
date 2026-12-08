import type { Metadata } from 'next'
import Script from 'next/script'
import localFont from 'next/font/local'
import { METADATA_CONFIG } from '@/lib/config'
import { GoogleAnalytics } from '@/components/googleAnalytics/GoogleAnalytics'
import './globals.css'
import { ThemeScript } from '@/components/ui/ThemeToggle/ThemeScript'

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

const meridian = localFont({
    src: '../public/fonts/meridian.woff2',
    variable: '--font-meridian',
    weight: '100 900',
    display: 'swap',
})

export const metadata: Metadata = {
    ...METADATA_CONFIG,
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    alternates: {
        canonical: '/',
    },
    verification: {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <ThemeScript />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
                {/* Tab/touch icons are emitted by Next from app/{favicon.ico,icon.svg,apple-icon.png};
                    public/icon.png is the 512px PWA icon referenced by manifest.json */}
                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#000000" />
            </head>
            <body
                className={`${meridian.variable} font-sans antialiased`}
                suppressHydrationWarning
            >
                {children}
                {GA_MEASUREMENT_ID ? (
                    <>
                        <Script
                            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
                            strategy="afterInteractive"
                        />
                        <Script id="ga4-config" strategy="afterInteractive">
                            {`
                                window.dataLayer = window.dataLayer || [];
                                function gtag(){dataLayer.push(arguments);}
                                gtag('js', new Date());
                                gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: true });
                            `}
                        </Script>
                        <GoogleAnalytics measurementId={GA_MEASUREMENT_ID} />
                    </>
                ) : null}
            </body>
        </html>
    )
}
