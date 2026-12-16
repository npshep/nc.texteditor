/*!
 * SPDX-FileCopyrightText: 2024 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
import stylelintConfig from '@nextcloud/stylelint-config'

// remove dependency on scss packages, which are not used in this project
stylelintConfig.extends = [];

export default stylelintConfig;