Ext.define("CGP.mmaterialprocess.processes.store.ProcessIO",{
    extend : 'Ext.data.Store',
    model : "CGP.mmaterialprocess.processes.model.ProcessIO",
    /**
     * @cfg {boolean} remoteSort
     * 是否在服务器端排序
     */
    remoteSort:false,
    /**
     * @cfg {Number} pageSize
     * 每页的记录数
     */
    /**
     * @cfg {Ext.data.Proxy} proxy
     * store proxy
     */
    proxy:{
        type:'memory'

    }
});
