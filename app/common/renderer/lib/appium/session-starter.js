/**
 *    Copyright 2024 HeadSpin, Inc.
 *    Modifications copyright OpenJS Foundation and other contributors,
 *    https://openjsf.org/
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import webdriver from 'webdriver';

import {DEFAULT_SERVER_PROPS} from '../../constants/webdriver.js';
import WDSessionDriver from './session-driver.js';

/**
 * Build server options, handling optional port
 * If port is not specified in serverOpts, use protocol default (80 for http, 443 for https)
 */
function buildServerOpts(serverOpts, extraOpts = {}) {
  const hasPort = serverOpts.port !== undefined && serverOpts.port !== null;

  // Start with defaults
  const baseDefaults = {...DEFAULT_SERVER_PROPS};

  // If no port specified, use protocol default
  if (!hasPort) {
    const protocol = serverOpts.protocol || baseDefaults.protocol || 'http';
    baseDefaults.port = protocol === 'https' ? 443 : 80;
  }

  return {...baseDefaults, ...serverOpts, ...extraOpts};
}

/**
 * Class used to retrieve a webdriver session,
 * either by creating a new one, or finding an existing one,
 * with additional safeguards for session parameters
 */
export default class WDSessionStarter {
  static async newSession(serverOpts, capabilities = {}) {
    const safeServerOpts = buildServerOpts(serverOpts, {capabilities});
    const sessionClient = await webdriver.newSession(safeServerOpts);
    return new WDSessionDriver(sessionClient);
  }

  static attachToSession(sessionId, serverOpts, capabilities = {}) {
    if (!sessionId) {
      throw new Error("Can't attach to a session without a session id");
    }
    const isW3C = true;
    const safeServerOpts = buildServerOpts(serverOpts, {sessionId, isW3C, capabilities});
    const sessionClient = webdriver.attachToSession(safeServerOpts);
    return new WDSessionDriver(sessionClient);
  }
}
