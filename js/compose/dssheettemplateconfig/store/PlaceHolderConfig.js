Ext.define("CGP.compose.dssheettemplateconfig.store.PlaceHolderConfig", {
    extend: 'Ext.data.Store',
    model: 'CGP.compose.dssheettemplateconfig.model.PlaceHolderConfig',
    autoSync : true,
    pageSize:10,
    proxy : {
        type : 'pagingmemory'
    }
});
