import assert from 'node:assert';

import State from 'gell-state';
import { materialize } from 'gell-domain/binding/javascript';

import timeperiod from './timeperiod.js';

class TimePeriods extends State {

    constructor(...defs) {
        super();

        this.add(...defs);
    }

    add(...defs) {
        defs.forEach(def => {
            const tp_ = materialize(def, timeperiod);
            tp_.def = def;

            this.set(def.id, tp_);
        });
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
