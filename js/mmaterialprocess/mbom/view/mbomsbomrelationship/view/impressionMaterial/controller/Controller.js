Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.controller.Controller',{
    editImpressionMaterial:function (store, record, editOrNew,mmtId){
        Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.view.EditWin',{
            store: store,
            record: record,
            editOrNew: editOrNew,
            mmtId: mmtId
        })
    }
})
