/*!
 * SPDX-FileCopyrightText: 2024 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
import stylelintConfig from '@nextcloud/stylelint-config'

export default {
    extends: [], // remove unused dependency on scss packages
    ignoreFiles: stylelintConfig.ignoreFiles,
    plugins: stylelintConfig.plugins,
    rules: stylelintConfig.rules,
    overrides: stylelintConfig.overrides
}
