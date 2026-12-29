const { default: DependencyContainer } = require('gell-dependency/container');

exports.mochaGlobalSetup = z => {}
exports.mochaGlobalTeardown = z => {}

function beforeAll() {
	const logger = console;

	this.logger = logger;
	this.deps = new DependencyContainer({ logger });
}

function setupContext(...args) {
	// this.deps = this.deps.branch({
	// });
}

exports.mochaHooks = {
	beforeAll: [beforeAll],

	beforeEach: [setupContext]
}
