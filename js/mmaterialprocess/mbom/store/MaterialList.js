Ext.define('CGP.mmaterialprocess.mbom.store.MaterialList', {
    extend: 'Ext.data.Store',
    model: 'CGP.mmaterialprocess.mbom.model.MaterialInfo',
    proxy:{
        type:'uxrest',
        url: mBomApiPath + 'api/eds/categories/{materialCategoryId}/materials',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    }
});