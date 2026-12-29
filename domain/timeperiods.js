import assert from 'node:assert';

import State from 'gell-state';

import * as timeperiod from './timeperiod.js';

/**
 * WIP: probably change this name to catalog
 */
class TimePeriods extends State {

    constructor(...defs) {
        super();

        this.add(...defs);
    }

    add(...defs) {
        defs.forEach(def => this.set(def.id, timeperiod.materialize(def)));
    }

	instance(timePeriod, dateTime=Date.now()) {
        assert(timePeriod);

        const tp_ = this.get(timePeriod);

        if (tp_) return tp_.instance(dateTime);
	}

}

export {
    TimePeriods
}

export default {
    TimePeriods
}