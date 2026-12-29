import assert from 'node:assert';
import _ from 'lodash';

import State from 'gell-state';
import { materialize } from 'gell-domain/binding/javascript';

import { add, intervalToDuration } from 'date-fns';

import calendar from './calendar.js';

const OPTIONS_FORWARD = { 
    yieldSnapshots: false
};

/**
 * WIP: this should probably extend State
 * 
 * WIP: protential attributes
 *  - parent
 *      - MONTH would be the parent of WEEK
 *  - child
 *      - MONTH would be the child of year
 *  - namedChildren
 *      - 'sunday', 'monday', etc are named children of WEEK
 */
class TimePeriod extends State {

    constructor(def) {
        super();

        // assert(def);

        this.def = def;
    }

    /**
     * WIP: does not allow for custom time periods (like season, fiscal year, etc)
     * 
     * @param {*} dateTime 
     * @returns 
     */
    instance(dateTime=Date.now()) {
        const ts = this.def.startF(dateTime).getTime();

        const { durationAttribute, nameFormat } = this.snapshotPartial(['durationAttribute', 'nameFormat']);

        const step = { [durationAttribute]: 1 };

        return materialize({
            startTs: ts,
            endTs: add(ts, step).getTime(),
            nameFormat
        }, calendar);
    }

    modDuration(dateTime) {
        assert(dateTime);

        return intervalToDuration({ start: this.def.startF(dateTime), end: dateTime });
    }

    *forward(start, end, options=OPTIONS_FORWARD) {
        assert(start, 'start is required');

        if (end) var endTs = (_.isDate(end) ? end : new Date(end)).getTime();
        const defaulted = _.defaults(options, OPTIONS_FORWARD);

        const step = { [this.def.durationAttribute]: 1 };

        let currentStart = this.def.startF(start).getTime();
        do {
            // console.debug('#####', new Date(currentStart), new Date(endTs), step);
            /**
             * WIP: calendar_ is really a projection of a time period
             *  - what attributes should be included?
             */
            const calendar_ = materialize({
                startTs: currentStart,
                endTs: add(currentStart, step).getTime(),
                nameFormat: this.def.nameFormat
            }, calendar);

            yield defaulted.yieldSnapshots ? calendar_.snapshot() : calendar_;

            currentStart = add(currentStart, step).getTime();
        } while (!end || currentStart < endTs);
    }

    /**
     * Like forward, but iterate backwards in time
     * 
     * @param {*} start 
     * @param {*} end 
     * @param {*} options 
     */
    *reverse(start, end, options=OPTIONS_FORWARD) {
        throw new Error('NYI')
    }

    /**
     * Iterate forward or back n number of time periods
     * 
     * @param {*} start 
     * @param {*} end 
     * @param {*} step 
     * @param {*} options 
     */
    *step(start, end, step=1, options=OPTIONS_FORWARD) {
        throw new Error('NYI')
    }

}

export default {
    class: TimePeriod,

    attributes: {
        id: 'string',
        label: 'string',
        icon: 'string',
        sortFormat: 'string',
        nameFormat: 'string',
        // startF: 'derived',
        durationAttribute: 'string'
    }
}
