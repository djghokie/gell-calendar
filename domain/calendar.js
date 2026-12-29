import State from 'gell-state';

import * as javascript from 'gell-domain/binding/javascript';

import { format } from 'date-fns';

class Calendar extends State {

    get startTs() {
        return this.get('startTs');
    }

    get endTs() {
        return this.get('endTs');
    }

}

const model = {
    class: Calendar,

    attributes: {
        startTs: 'timestamp',
        endTs: 'timestamp',
        nameFormat: 'string',
        name: function() {
            const { startTs, nameFormat } = this.snapshotPartial(['startTs', 'nameFormat']);

            if (startTs && nameFormat) return format(startTs, nameFormat);
        }
    }
}

const materialize = calendar$ => javascript.materialize(calendar$, model);

export {
    Calendar,
    materialize
}

export default {
    Calendar,
    materialize
}