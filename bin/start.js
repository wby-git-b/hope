/**
 * 服务端启动入口
 * 用法：node bin/start.js --env=local|beta|production
 */
const args = process.argv.slice(2);
const envArg = args.find(arg => arg.startsWith('--env='));

if (envArg) {
	process.env._ENV = envArg.split('=')[1];
}
process.env._ENV = process.env._ENV || 'local';

const { serverStart } = require('../index.js');
const pkg = require('../package.json');

serverStart({ name: pkg.name });
