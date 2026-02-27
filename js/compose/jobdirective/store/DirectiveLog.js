/**
 * Created by admin on 2020/8/12.
 */

Ext.define("CGP.compose.jobdirective.store.DirectiveLog",{
    extend : 'Ext.data.Store',
    requires : ["CGP.compose.jobdirective.model.DirectiveLog"],

    model : "CGP.compose.jobdirective.model.DirectiveLog",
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
