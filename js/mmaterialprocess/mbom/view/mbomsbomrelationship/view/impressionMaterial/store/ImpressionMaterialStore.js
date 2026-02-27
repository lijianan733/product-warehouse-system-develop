Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.store.ImpressionMaterialStore",{
    extend : 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.model.ImpressionMaterial',
    autoSync : true,
    proxy : {
        type : 'memory'
    }
});
