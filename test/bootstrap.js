import DependencyContainer from 'gell-dependency/container';

export const mochaGlobalSetup = z => {}
export const mochaGlobalTeardown = z => {}

function beforeAll() {
	const logger = console;

	this.logger = logger;
	this.deps = new DependencyContainer({ logger });
}

function setupContext(...args) {
	// this.deps = this.deps.branch({
	// });
}

export const mochaHooks = {
	beforeAll: [beforeAll],

	beforeEach: [setupContext]
}
