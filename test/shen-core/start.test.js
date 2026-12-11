process.env._ENV = 'local';

const assert = require('assert');
const supertest = require('supertest');
const md5 = require('md5');
const shenCore = require('../../shen-core');

const signKey = require('../../config/config.default.js').apiSignVerify.signKey;
const st = Date.now();
const signed = (req) => req.set('s_t', st).set('s_sign', md5(`${signKey}_${st}`));

describe('shen-core start', function() {
	this.timeout(60000);

	let request;
	let server;

	it('启动服务', async () => {
		const app = await shenCore.start({ name: 'shen' });
		server = app.listen();
		request = supertest(server);
	});

	it('GET /api/project/list', async () => {
		const res = await signed(request.get('/api/project/list'));
		assert(res.body.success === true);
		assert(Array.isArray(res.body.data));
	});

	it('GET /api/project/model_list', async () => {
		const res = await signed(request.get('/api/project/model_list'));
		assert(res.body.success === true);
	});

	after(() => server && server.close());

	it('GET /api/project 缺少签名时拦截', async () => {
		const res = await request.get('/api/project/model_list');
		assert(res.body.success === false);
		assert(res.body.code === 445);
	});
});
