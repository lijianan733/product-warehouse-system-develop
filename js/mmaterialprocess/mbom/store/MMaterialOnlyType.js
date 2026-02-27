/**
 * Created by nan on 2020/1/20.
 * 生产物料，SMT的store
 */
Ext.define('CGP.mmaterialprocess.mbom.store.MMaterialOnlyType', {
    extend: 'Ext.ux.data.store.UxTreeStore',
    model: 'CGP.mmaterialprocess.mbom.model.Material',
    nodeParam: '_id',
    pageSize: 25,
    root: {
        _id: 'root',
        name: ''
    },
    autoLoad: true,
    autoSync: false,
    proxy: {
        type: 'treerest',
        url: adminPath + 'api/materials/{id}/childNodes',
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
                    value: "com.qpp.cgp.domain.bom.MaterialType"
                }
            ])
        }
    },
    params: null
})
