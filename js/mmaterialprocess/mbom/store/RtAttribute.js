Ext.define("CGP.mmaterialprocess.mbom.store.RtAttribute",{

    extend : 'Ext.data.Store',
    requires : ['CGP.mmaterialprocess.mbom.model.RtAttribute'],

    model : 'CGP.mmaterialprocess.mbom.model.RtAttribute',
    proxy:{
        type:'uxrest',
        url:mBomApiPath + 'api/admin/runtimeType/attributes',
        reader:{
            type:'json',
            root:'data.content'
        }
    },
    autoLoad:true
});