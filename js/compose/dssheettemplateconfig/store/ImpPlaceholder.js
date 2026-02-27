Ext.define("CGP.compose.dssheettemplateconfig.store.ImpPlaceholder",{
    extend : 'Ext.data.Store',
    requires : ["CGP.compose.dssheettemplateconfig.model.ImpPlaceholder"] ,

    model : 'CGP.compose.dssheettemplateconfig.model.ImpPlaceholder',
    autoSync : true,
    proxy : {
        type : 'memory'
    },
    autoLoad:true

});
