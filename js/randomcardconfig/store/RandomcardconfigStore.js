/**
 * @author xiu
 * @date 2025/8/26
 */
Ext.define('CGP.randomcardconfig.store.RandomcardconfigStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.randomcardconfig.model.RandomcardconfigModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: false,
    proxy: {
        type: 'pagingmemory'
    },
    data: [],
})