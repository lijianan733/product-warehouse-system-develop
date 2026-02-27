Ext.define("CGP.mmaterialprocess.mbom.view.generateprocess.store.CriticalStore",{
    extend : 'Ext.data.Store',

    model : 'CGP.mmaterialprocess.mbom.view.generateprocess.model.CriticalModel',
    autoSync : true,
    proxy : {
        type : 'memory'
    }
});
