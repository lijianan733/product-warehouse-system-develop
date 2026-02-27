Ext.define("CGP.compose.dsurltemplate.store.Variable",{
    extend : 'Ext.data.Store',
    requires : ["CGP.compose.dsurltemplate.model.Variable"] ,

    model : 'CGP.compose.dsurltemplate.model.Variable',
    autoSync : true,
    proxy : {
        type : 'memory'
    },
    autoLoad:true

});
