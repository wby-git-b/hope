/**
 * 前端工程构建入口
 * 用法：node bin/build.js --env=local|production
 */
const args = process.argv.slice(2);
const envArg = args.find(arg => arg.startsWith('--env='));

process.env._ENV = envArg ? envArg.split('=')[1] : (process.env._ENV || 'production');

const { frontendBuild } = require('../index.js');

frontendBuild(process.env._ENV);
