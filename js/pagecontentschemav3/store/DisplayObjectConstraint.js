Ext.define("CGP.pagecontentschemav3.store.DisplayObjectConstraint",{
    extend : 'Ext.data.Store',

    model : 'CGP.pagecontentschemav3.model.DisplayObjectConstraint',
    proxy : {
        type : 'memory'
    },
    autoSync : true
});
