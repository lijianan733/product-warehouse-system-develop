/**
 * Created by admin on 2020/7/10.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ComposingElements", {
    extend: 'Ext.data.Store',
    requires: ["CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.ComposingElements"],
    jobConfigId: null,
    model: "CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.ComposingElements",
    /**
     * @cfg {boolean} remoteSort
     * 是否在服务器端排序
     */
    remoteSort: true,
    /**
     * @cfg {Number} pageSize
     * 每页的记录数
     */
    pageSize: 25,
    /**
     * @cfg {Ext.data.Proxy} proxy
     * store proxy
     */
    proxy: {
        type: 'uxrest',//jobConfigId
        url: composingPath + 'api/jobConfigs/{jobConfigId}/pagesAndSignatureTypeConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
    store: [
        {
            property: '_id',
            direction: 'ASC'
        }
    ],
    params: null,
    constructor: function (config) {
        var me = this;
        var jobConfigId = JSGetQueryString('jobConfigId');
        if (jobConfigId) {
            me.jobConfigId = jobConfigId;
            me.proxy.url = composingPath + 'api/jobConfigs/' + jobConfigId + '/pagesAndSignatureTypeConfigs';
        } else {
            me.proxy.url = composingPath + 'api/pageConfigs';
            me.proxy.reader = {
                type: 'json',
                root: 'data.content'
            }
        }
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    },
    /**
     * @cfg {boolean} autoLoad
     * 是否自动加载
     */
    autoLoad: true
});
