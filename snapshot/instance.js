import assert from 'node:assert';
import _ from 'lodash';

import timestamp from 'gell-domain/type/standard/timestamp';

export const __metadata = {
    name: 'timeperiod.instance',
    description: 'returns the CALENDAR instance of a predefined time period that contains a date (defaults to now)',
    triggers: {
        effect: {
            params: {
                timePeriod: 'string',
                dateTime: {
                    type: 'timestamp',
                    optional: true
                }
            }
        },
        api: {
            params: {
                timePeriod: 'string',
                dateTime: {
                    type: 'timestamp',
                    optional: true
                }
            }
        }
    }
}

function toDateTime(dateTime) {
    if (_.isNil(dateTime) || dateTime === '') return undefined;

    return _.isString(dateTime) ? timestamp.coerce(dateTime) : dateTime;
}

function doInstance({ timePeriod, dateTime }, deps) {
    assert(timePeriod, 'timePeriod is required');

    const { timePeriods } = deps.resolve('timePeriods');

    const calendar_ = timePeriods.instance(timePeriod, toDateTime(dateTime));

    if (!calendar_) throw Object.assign(new Error(`time period not found (id=${timePeriod})`), { status: 404 });

    return calendar_;
}

export async function effect({ params={}, deps }) {
    const { logger } = deps.resolve('logger');

    logger.info('executing effect (name="timeperiod.instance")');

    return doInstance(params, deps);
}

/**
 * WIP: placeholder for getting an instance (calendar) from a predefined time period
 */
export async function api({ params={}, deps }) {
    const { logger } = deps.resolve('logger');

    logger.info('executing api (name="timeperiod.instance")');

    return doInstance(params, deps);
}
