import assert from 'node:assert';
import _ from 'lodash';

import { materialize } from 'gell-domain/binding/javascript';

import timeperiod from '../../domain/timeperiod.js';
import { month } from '../../standard.js';

import { assertEvent } from '../../ut/assert.js';

describe('month time period', function() {
    let timePeriod_;

    beforeEach(function() {
        timePeriod_ = materialize(month, timeperiod);
        timePeriod_.def = month;
    })

    describe('calendar instance', function() {
        beforeEach(function() {
        })
    
        it('now', function() {
            const calendar_ = timePeriod_.instance();

            const calendar$ = calendar_.snapshot();

            assert(calendar$.startTs);
        })

        it('specific month', function() {
            const calendar_ = timePeriod_.instance('6/24/2024 17:55');

            const calendar$ = calendar_.snapshot();

            assertEvent.bounds(calendar$, '6/1/2024', { months: 1 });
        })
    })
})
