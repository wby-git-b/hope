module.exports = {
	// 服务端监听配置
	server: {
		port: Number(process.env.PORT) || 8080,
		host: process.env.IP || '0.0.0.0'
	}
};
