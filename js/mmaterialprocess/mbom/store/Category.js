Ext.define("CGP.mmaterialprocess.mbom.store.Category",{

    extend : 'Ext.data.Store',
    fields: ['name','id'],
    proxy:{
        type:'uxrest',
        url:mBomApiPath + 'api/admin/materials/categories',
        reader:{
            type:'json',
            root:'data'
        }
    },
    autoLoad:true
});