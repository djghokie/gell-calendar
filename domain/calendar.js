import { format } from 'date-fns';

export default {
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
