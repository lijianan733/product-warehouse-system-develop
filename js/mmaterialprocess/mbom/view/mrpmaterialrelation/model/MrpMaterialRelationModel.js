/**
 * @Description:
 * @author nan
 * @date 2023/4/26
 */
Ext.define('CGP.mmaterialprocess.mbom.view.mrpmaterialrelation.model.MrpMaterialRelationModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.material.MrpMaterialRelationship'
        },
        /**
         * 关联物料
         */
        {
            name: 'material',
            type: 'object'
        },
        /**
         * mrp系统对应的物料信息
         */
        {
            name: 'mrpMaterialInfo',
            type: 'object'
        },
        /**
         * 对应生产中心，不用生产中心对应的Mrp系统中的物料代码，名称不同
         */
        {
            name: 'manufactureCenters',
            type: 'array'
        },
    ],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/mrpMaterialRelationships/',
        reader: {
            type: 'json',
            root: 'data'
        }
    },
});
