Ext.define('CGP.mmaterialprocess.mbom.store.MaterialDetail', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.model.MaterialDetail',
    proxy:{
        type:'uxrest',
        url: mBomApiPath + 'api/eds/materialDTOs/{id}',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
