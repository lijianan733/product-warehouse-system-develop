/**
 * Created by admin on 2020/8/12.
 */

Ext.define("CGP.compose.template.store.Impression",{
    extend : 'Ext.data.Store',
    requires : ["CGP.compose.template.model.Impression"],

    model : "CGP.compose.template.model.Impression",
    /**
     * @cfg {boolean} remoteSort
     * 是否在服务器端排序
     */
    remoteSort:false,
    /**
     * @cfg {Number} pageSize
     * 每页的记录数
     */
    pageSize:25,
    /**
     * @cfg {Ext.data.Proxy} proxy
     * store proxy
     */
    proxy:{
        type:'uxrest',
        timeout: 90000,
        url:composingPath + 'api/templates/list?type={type}',
        reader:{
            type:'json',
            root:'data.content'
        }
    },
    /**
     * @cfg {boolean} autoLoad
     * 是否自动加载
     */
    autoLoad:true,

    constructor: function(config) {
        this.proxy.url = composingPath + 'api/templates/list?type='+config.type;
        this.callParent(arguments);
    }
});
