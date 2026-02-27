/**
 * Created by admin on 2020/8/12.
 */

Ext.define("CGP.compose.jobdirective.store.JobDirective",{
    extend : 'Ext.data.Store',
    requires : ["CGP.compose.jobdirective.model.JobDirective"],

    model : "CGP.compose.jobdirective.model.JobDirective",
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
        url:composingPath + 'api/jobDirectives',
        reader:{
            type:'json',
            root:'data.content'
        }
    },
    /**
     * @cfg {boolean} autoLoad
     * 是否自动加载
     */
    autoLoad:true
});
