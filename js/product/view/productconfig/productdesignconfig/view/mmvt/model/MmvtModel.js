/**
 * @Description:只有部分属性，和添加了material字段
 * @author nan
 * @date 2024/3/1
 */
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.mmvt.model.MmvtModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string',
            useNull: true
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: "com.qpp.cgp.domain.bom.MaterialMvt"
        },
        {
            name: 'materialPath',
            type: 'string'
        },
        {
            name: 'material',
            type: 'object'
        },
        {
            name: 'materialViewType',
            type: 'object',
        },
        //用于pmvt的唯一标识
        {
            name: 'code',
            type: 'string'
        },
        //显示名
        {
            name: 'displayName',
            type: 'string'
        },
        {
            name: 'sortOrder',
            type: 'int'
        },
        //标识是否被PMVT覆盖而失效
        {
            name: 'isEffective',
            type: 'boolean'
        },
        //标识是否支持随机卡功能
        // random
        // fix
        {
            name: 'designMethod',
            type: 'string',
            defaultValue: 'FIX'
        },
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/materialMvts',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
