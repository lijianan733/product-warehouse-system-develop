Ext.define("CGP.pagecontentschemav3.store.PriceArea",{
    extend : 'Ext.data.Store',

    model : 'CGP.pagecontentschemav3.model.PriceArea',
    autoSync : true,
    proxy : {
        type : 'memory'
    }
});