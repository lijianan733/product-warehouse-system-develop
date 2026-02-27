Ext.define('CGP.mmaterialprocess.technologycategory.store.Catalog', {
    extend: 'Ext.ux.data.store.UxTreeStore',
    nodeParam: '_id',
    model: 'CGP.mmaterialprocess.technologycategory.model.Catalog',
    root: {
        _id: 'root',
        name: ''
    },
    autoSync: false,
    //    expanded: true,
    autoLoad: true,
    proxy: {
        type: 'treerest',
        url: mBomApiPath + 'api/eds/categories/{id}/children',
        headers: {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        },
        reader: {
            type: 'json',
            root: 'data'
        },
        extraParams: {
            filter: Ext.JSON.encode([
                {
                    name: 'clazz',
                    type: 'string',
                    value: 'com.qpp.qris.eds.domain.category.TechCategory'
                }
            ])
        }
    }
})
