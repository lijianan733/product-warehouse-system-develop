Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.PlaceHolderConfig", {
    extend: 'Ext.data.Store',
    model: 'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.PlaceHolderConfig',
    autoSync: true,
    sorters: 'sortOrder',
    pageSize: 10,
    proxy: {
        type: 'pagingmemory'
    }
});
