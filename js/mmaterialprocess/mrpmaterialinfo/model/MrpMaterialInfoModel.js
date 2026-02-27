/**
 * @Description:
 * @author nan
 * @date 2023/4/26
 */
Ext.define('CGP.mmaterialprocess.mrpmaterialinfo.model.MrpMaterialInfoModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.material.MrpMaterialInfo'
        },
        {
            name: 'mrpCode',
            type: 'string'
        },
        {
            name: 'mrpName',
            type: 'string',
        },
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/mrpMaterialInfos',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
