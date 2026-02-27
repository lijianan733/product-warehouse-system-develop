/**
 * Created by nan on 2019/10/15.
 */
//错误日志的地址
//http://4feebbc516514500ad08d350d0e779da@192.168.26.56/22
//http://3f6e4517471f4a68a025e3be21a38f32@192.168.26.56/25 测试地址
window.sentryUrl = 'http://4feebbc516514500ad08d350d0e779da@192.168.26.56/22';
//缓存版本
window.cacheVersion = '2.0.19';
window.stageWebsites = ['dev-sz-qpson-nginx.qppdev.com', 'sz-nginx-test1.qppdev.com'];
window.cnWebsites=['test-qpmn-cn.qppdev.com','uat.popprint.cn'];

//当前环境为开发环境
window.env = 'cn_prod';
window.clientMonitorConfig = {
    //收集器地址
    collector: 'http://192.168.26.160' + '/skywalking',
    service: 'cgp-admin',
    //监控网页名称
    pagePath: 'test',
    serviceVersion: 'v1.0.0',
    useFmp: true
};
window.websiteName = '产品库系统';
