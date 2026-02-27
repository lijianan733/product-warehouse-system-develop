Ext.define("CGP.mmaterialprocess.mbom.store.Constraint",{
    extend : 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.model.Constraint',
    autoSync : true,
    proxy : {
        type : 'memory'
    }
});