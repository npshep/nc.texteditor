/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { createAppConfig } from '@nextcloud/vite-config'
import path from 'node:path'

export default createAppConfig(
	{
		viewer: path.resolve(__dirname, 'src', 'viewer.js'),
	},
	{
		config: {
			resolve: {
				dedupe: ['vue'],
			},
		},
	},
)
