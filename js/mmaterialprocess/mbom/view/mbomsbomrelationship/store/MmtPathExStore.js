Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.store.MmtPathExStore",{
    extend : 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.model.MmtPathExModel',
    autoSync : true,
    proxy : {
        type : 'memory'
    }
});