Ext.define("CGP.compose.dsdatasource.store.Selector",{
    extend : 'Ext.data.Store',
    requires : ["CGP.compose.dsdatasource.model.Selector"] ,

    model : 'CGP.compose.dsdatasource.model.Selector',
    autoSync : true,
    proxy : {
        type : 'memory'
    },
    autoLoad:true

});
