import type { Snapshot } from '@juspay/blend-design-system/tokens'
import { WikiTalesDefaultConfig } from './brand-configs'

export const snapshots: Map<string, Snapshot[]> = new Map([
    [
        'wikitales/default',
        [
            {
                id: 'snapshot_1711000000000',
                branchId: 'wikitales/default',
                brandConfig: WikiTalesDefaultConfig,
                savedBy: 'mock-user-1',
                savedByName: 'Design Team',
                savedAt: new Date('2024-03-21T10:00:00Z'),
                label: 'Before color change',
                isAutoSave: false,
            },
        ],
    ],
])
