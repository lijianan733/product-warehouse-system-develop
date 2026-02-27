/**
 * Created by admin on 2020/8/12.
 */

Ext.define("CGP.compose.template.store.Template",{
    extend : 'Ext.data.Store',
    requires : ["CGP.compose.template.model.Template"],

    model : "CGP.compose.template.model.Template",
    /**
     * @cfg {boolean} remoteSort
     * 是否在服务器端排序
     */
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
        url:composingPath + 'api/templates/logs',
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
    remoteSort: true,
    sorters: [
        {
            property: '_id',
            direction: 'DESC'
        }
    ],
});
