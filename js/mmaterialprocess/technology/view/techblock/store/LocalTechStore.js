Ext.define("CGP.mmaterialprocess.technology.view.techblock.store.LocalTechStore",{
    extend : 'Ext.data.Store',

    model : 'CGP.mmaterialprocess.technology.view.techblock.model.LocalTechModel',
    autoSync : true,
    proxy : {
        type : 'memory'
    }
});
