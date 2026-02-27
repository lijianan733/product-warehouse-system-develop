/**
 * Created by admin on 2020/7/10.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ComposingElementsLocal", {
    extend: 'Ext.data.Store',
    requires: ["CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.ComposingElements"],

    model: "CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.ComposingElements",

    /**
     * @cfg {Number} pageSize
     * 每页的记录数
     */
    pageSize: 100,
    /**
     * @cfg {Ext.data.Proxy} proxy
     * store proxy
     */
    proxy: {
        type: 'memory'

    }
});
