import assert from 'node:assert';
import _ from 'lodash';

import { TimePeriods } from '../../domain/timeperiods.js';
import { day, week } from '../../standard.js';

import * as instance from '../../snapshot/instance.js';

describe('snapshot time period instance', function() {
    let deps;

    beforeEach(function() {
        const timePeriods = new TimePeriods(day, week);

        deps = this.deps.branch({
            timePeriods
        });
    })

    describe('effect', function() {
        beforeEach(function() {
        })
    
        it('returns calendar_', async function() {
            const calendar_ = await instance.effect({
                params: {
                    timePeriod: 'week'
                },
                deps
            });

            const calendar$ = calendar_.snapshot();

            assert(calendar$.startTs);
        })
    })

    describe('api', function() {
        beforeEach(function() {
        })
    
        it('returns calendar_', async function() {
            const calendar_ = await instance.api({
                params: {
                    timePeriod: 'week'
                },
                deps
            });

            const calendar$ = calendar_.snapshot();

            assert(calendar$.startTs);
        })
    })
})
