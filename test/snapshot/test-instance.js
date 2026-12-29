import assert from 'node:assert';

import { compile as compileTypes } from 'gell-domain/type/compiler';
import { compileParams } from 'gell-domain/event/compiler';
import { validate } from 'gell-domain/type/javascript';

import { TimePeriods } from '../../domain/timeperiods.js';
import { day, week } from '../../standard.js';

import { assertEvent } from '../../ut/assert.js';

import * as instance from '../../snapshot/instance.js';

const TRIGGERS = ['effect', 'api'];

describe('timeperiod.instance', function() {
    let deps;

    beforeEach(function() {
        deps = this.deps.branch({
            timePeriods: new TimePeriods(day, week)
        });
    })

    describe('metadata', function() {
        function failures(trigger, params) {
            const spec = compileParams(instance.__metadata.triggers[trigger].params);

            return validate(params, spec, compileTypes(), true).map(({ property }) => property);
        }

        it('defines name', function() {
            assert.strictEqual(instance.__metadata.name, 'timeperiod.instance');
        })

        TRIGGERS.forEach(trigger => {
            it(`${trigger} requires timePeriod only`, function() {
                assert.deepStrictEqual(failures(trigger, {}), ['timePeriod']);
                assert.deepStrictEqual(failures(trigger, { timePeriod: 'week' }), []);
            })

            it(`${trigger} validates dateTime`, function() {
                assert.deepStrictEqual(failures(trigger, { timePeriod: 'week', dateTime: '6/26/2024' }), []);
                assert.deepStrictEqual(failures(trigger, { timePeriod: 'week', dateTime: 'invalid' }), ['dateTime']);
            })
        })
    })

    function defTests(trigger) {
        describe(trigger, function() {
            const invoke = params => instance[trigger]({ params, deps });

            it('returns current calendar_ by default', async function() {
                const calendar_ = await invoke({ timePeriod: 'week' });

                const { startTs, endTs } = calendar_.snapshot();

                assert(startTs <= Date.now());
                assert(endTs > Date.now());
            })

            it('blank dateTime is the same as omitted', async function() {
                const calendar_ = await invoke({ timePeriod: 'week', dateTime: '' });

                assert(calendar_.snapshotAttribute('endTs') > Date.now());
            })

            it('returns calendar_ containing dateTime', async function() {
                const ts = new Date('6/26/2024 15:30').getTime();

                for (const dateTime of [ts, String(ts), '6/26/2024 15:30', new Date(ts)]) {
                    const calendar_ = await invoke({ timePeriod: 'week', dateTime });

                    assertEvent.bounds(calendar_, '6/23/2024', { weeks: 1 });
                }
            })

            it('timePeriod is required', async function() {
                await assert.rejects(invoke({}), /timePeriod is required/);
            })

            it('unknown timePeriod is not found', async function() {
                await assert.rejects(invoke({ timePeriod: 'season' }), { status: 404 });
            })
        })
    }

    TRIGGERS.forEach(defTests);
})
