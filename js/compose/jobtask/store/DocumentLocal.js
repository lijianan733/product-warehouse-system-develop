/**
 * Created by admin on 2020/8/12.
 */

Ext.define("CGP.compose.jobtask.store.DocumentLocal",{
    extend : 'Ext.data.Store',
    requires : ["CGP.compose.jobtask.model.DocumentLocal"],

    model : "CGP.compose.jobtask.model.DocumentLocal",
    /**
     * @cfg {Number} pageSize
     * 每页的记录数
     */
    pageSize:25,
    /**
     * @cfg {Ext.data.Proxy} proxy
     * store proxy
     */
    proxy : {
        type : 'memory'
    },
    autoLoad:true
});
