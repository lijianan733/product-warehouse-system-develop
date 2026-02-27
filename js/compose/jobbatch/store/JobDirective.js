/**
 * Created by admin on 2020/8/17.
 */

Ext.define("CGP.compose.jobbatch.store.JobDirective",{
    extend : 'Ext.data.Store',
    requires : ["CGP.compose.jobbatch.model.JobDirective"],

    model : "CGP.compose.jobbatch.model.JobDirective",
    /**
     * @cfg {Number} pageSize
     * 每页的记录数
     */
    pageSize:10,
    /**
     * @cfg {Ext.data.Proxy} proxy
     * store proxy
     */
    proxy : {
        type : 'memory'
    },
    autoLoad:true
});
