Ext.define('CGP.virtualcotainerobject.store.ContentMapItem', {
    extend: 'Ext.data.Store',
    requires: ['CGP.virtualcotainerobject.model.ContentMapItem'],

    model: 'CGP.virtualcotainerobject.model.ContentMapItem',
    /**
     * @cfg {Number} pageSize
     * 每页的记录数
     */
    // pageSize:50,
    proxy : {
        type : 'memory'
    }
});