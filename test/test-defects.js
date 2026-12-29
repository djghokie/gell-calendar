import assert from 'node:assert';
import _ from 'lodash';

import { materialize } from 'gell-domain/binding/javascript';

import timeperiod from '../domain/timeperiod.js';
import { TimePeriods } from '../domain/timeperiods.js';
import standard from '../standard.js';

import { startOfDay, format } from 'date-fns';
import { formatInTimeZone } from 'date-fns-tz';

describe('gell-calendar defects', function() {
    beforeEach(function() {
    })

    /**
     * NOTE: never knew this is how date parsing works in javascript
     */
    it('date creation', function() {
        assert.strictEqual('03/16/2025, 6:00 PM', format(new Date('2025-03-17'), "Pp"));  // in Americe/Denver time zone
        assert.strictEqual('03/16/2025, 6:00 PM', formatInTimeZone(new Date('2025-03-17'), 'America/Denver', "Pp"));  // in Americe/Denver time zone
        
        assert.strictEqual('03/17/2025, 12:00 AM', format(new Date('03/17/2025'), "Pp"));  // in Americe/Denver time zone
        
        // USING THIS FORM OF DATE PARSING USES UTC!
        assert.strictEqual(new Date('2025-03-17').getTime(), Date.UTC(2025, 2, 17));
    })

    describe('time period', function() {
        beforeEach(function() {
        })
    
        it('day instance is correct', function() {
            const day = materialize(standard.day, timeperiod);
            day.def = standard.day;

            // const tp = day.instance(new Date('2025-03-17'));  // DONT DO THIS
            const tp = day.instance(new Date('03/17/2025'));  // DO THIS INSTEAD

            const { startTs, endTs } = tp.snapshot();

            assert.strictEqual('03/17/2025, 12:00 AM', format(startTs, "Pp"));
            assert.strictEqual('03/18/2025, 12:00 AM', format(endTs, "Pp"));
        })
    })
})