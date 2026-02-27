Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.store.SubRelationStore",{
    extend : 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.model.SubRelationModel',
    autoSync : true,
    proxy : {
        type : 'memory'
    }
});