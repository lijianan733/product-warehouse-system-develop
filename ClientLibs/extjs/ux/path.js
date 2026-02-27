var baseGather = {
        70: {
            prefix: `https`,
            serverAim: `dev-sz-qpson-nginx.qppdev.com`,
            mockup: 'dev-sz-qpson-nginx.qppdev.com',
        },
        73: {
            prefix: `https`,
            serverAim: `sz-nginx-test1.qppdev.com`,
            mockup: 'sz-nginx-test1.qppdev.com',
        },
        stage: {
            prefix: `https`,
            serverAim: `stage-dg-qpson.qppdev.com`,
            mockup: 'release-hkdc-qpson.qppdev.com',
        },
        stage_mmvt: { //功能环境
            prefix: `https`,
            serverAim: `sz-nginx-test1.qppdev.com/stage`,
            mockup: 'sz-nginx-test1.qppdev.com',
        },
        release: {
            prefix: `https`,
            serverAim: `release-dg-qpson.qppdev.com`,
            mockup: 'release-hkdc-qpson.qppdev.com',
        },
        cn: {
            prefix: `https`,
            serverAim: `uat.popprint.cn`,
            mockup: 'uat.popprint.cn',
        },
        feature1: {
            prefix: `https`,
            serverAim: `feature1-qpmn.qppdev.com`,
            mockup: 'test-qpmn-cn.qppdev.com',
        },
        stage_cn: {
            prefix: `https`,
            serverAim: `stage.popprint.cn`,
            mockup: 'stage.popprint.cn',
        },
    },
    userGather = {
        wjf: { //魏家锋
            prefix: `http`,
            serverAim: `192.168.41.194`,
            mockup: 'dev-sz-qpson-nginx.qppdev.com', //mockup由刘威写的 其他人没这个项目
        },
        zdy: { //钟德屹
            prefix: `http`,
            serverAim: `192.168.41.115`,
            mockup: 'dev-sz-qpson-nginx.qppdev.com',
        },
        cbs: { //陈宝石
            prefix: `http`,
            serverAim: `192.168.41.188:80`,
            mockup: 'dev-sz-qpson-nginx.qppdev.com',
        },
        dcw: { //杜成伟
            prefix: `http`,
            serverAim: `192.168.41.123`,
            mockup: 'dev-sz-qpson-nginx.qppdev.com',
        },
        hjx: { //黄佳新
            prefix: `http`,
            serverAim: `192.168.41.137:8080`,
            mockup: 'dev-sz-qpson-nginx.qppdev.com',
        }
    },
    paramsGather = {...userGather, ...baseGather},
    type = '73',
    {prefix, serverAim, mockup} = paramsGather[type];


var mccsPath = `${prefix}://${serverAim}/mccs/`;
var localPath = `${prefix}://192.168.41.188:8080/`;
var adminPath = `${prefix}://${serverAim}/cgp-rest/`;
var pageServerPath = `${prefix}://${serverAim}/page/`;
var cmsPagePath = `${prefix}://${serverAim}/cms-saas/`;
var mBomApiPath = `${prefix}://${serverAim}/qris-eds/`;
var imageServer = `${prefix}://${serverAim}/file/file/`;
var mockupPath = `${prefix}://${mockup}/mockup-service/`;
var mockPath = `${prefix}://127.0.0.1:4523/mock/618270/`
var preApiPath = `${prefix}://${serverAim}/qris-prepss/`;
var apiPath = `${prefix}://${serverAim}/eds-management/`;
var jobServerPath = `${prefix}://${serverAim}/job-producer/`;
var DSServerPath = `${prefix}://${serverAim}/qpp-ds-server/`;
var QpDesignPath = 'https://pstest.qppdev.com/qpdesign.uoms/'
var operationLogPath = `${prefix}://${serverAim}/operation-logs/`;
var impressionServerPath = `${prefix}://${serverAim}//impression/`;
var cgp2ComposingPath = `${prefix}://${serverAim}/cgp2-composing/`;
var composingPath = `${prefix}://${serverAim}/composing-config-management/`;
var projectThumbServer = `${prefix}://${serverAim}/file/file/composingPreview/`;
var distributeServerPath = `${prefix}://${serverAim}/impression-distribute/`;


