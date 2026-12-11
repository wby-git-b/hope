module.exports = {
	name: 'shen',

	// 路由兜底跳转首页
	homePage: '/',

	// API 签名校验
	apiSignVerify: {
		signKey: 'klx05hb3n1c9ujp8uhxbs2ikkiowp212',
		// 不做签名校验的路径
		whiteList: []
	}

	// 数据库配置（app.extend.database 使用 knex，按需开启）
	// db: {
	// 	client: 'mysql2',
	// 	connection: { host: '', port: 3306, user: '', password: '', database: '' },
	// 	pool: { min: 0, max: 10 }
	// }
};
