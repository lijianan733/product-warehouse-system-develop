/**
 * Created by nan on 2018/10/24.
 */
Ext.define('CGP.material.store.SelectBomTree', {
    extend: 'Ext.ux.data.store.UxTreeStore',
    model: 'CGP.material.model.Material',
    nodeParam: '_id',
    type: 'material',
    constructor: function (config) {
        this.proxy = {
            extraParams: config.params,
            type: 'treerest',
            isRepeat: true,
            url: adminPath + `api/materials/bomTree/{id}/children?type=${this.type}`,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            reader: {
                type: 'json',
                root: 'data'
            }
        };

        this.callParent(arguments);
    }
})