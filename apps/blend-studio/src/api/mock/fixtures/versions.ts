import type { Version } from '@juspay/blend-design-system/tokens'
import { WikiTalesDefaultConfig } from './brand-configs'

export const versions: Map<string, Version[]> = new Map([
    [
        'wikitales/default',
        [
            {
                id: '2.1.0',
                branchId: 'wikitales/default',
                version: '2.1.0',
                brandConfig: WikiTalesDefaultConfig,
                changelog: 'Updated primary color, improved contrast ratios',
                isBreaking: false,
                isPrerelease: false,
                publishedBy: 'mock-user-1',
                publishedByName: 'Design Team',
                publishedAt: new Date('2024-03-20'),
                downloadCount: 1247,
                lastDownloadedAt: new Date('2024-03-25'),
                parentVersion: '2.0.5',
            },
            {
                id: '2.0.5',
                branchId: 'wikitales/default',
                version: '2.0.5',
                brandConfig: WikiTalesDefaultConfig,
                changelog: 'Bug fixes for dark mode',
                isBreaking: false,
                isPrerelease: false,
                publishedBy: 'mock-user-1',
                publishedByName: 'Design Team',
                publishedAt: new Date('2024-03-10'),
                downloadCount: 892,
                lastDownloadedAt: new Date('2024-03-20'),
                parentVersion: '2.0.4',
            },
        ],
    ],
])
