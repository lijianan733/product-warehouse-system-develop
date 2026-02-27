Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ComposingElementSize", {
    extend: 'Ext.data.Store',
    model: 'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.ComposingElementSize',
    autoSync : true,
    pageSize:10,
    proxy : {
        type : 'pagingmemory'
    }
});
