/**
 * @author xiu
 * @date 2025/9/26
 */
Ext.define('CGP.materialproducedayssetting.model.MaterialProduceDaysSettingModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'int',
            useNull: true
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.common.color.RgbColor'
        },
        {
            name: 'table',
            type: 'array'
        },
        {
            name: 'manufactureCenter',
            type: 'object',
        },
        {
            name: 'description',
            type: 'string',
        },
        {
            name: 'material',
            type: 'object',
        },
        {
            name: 'childSetting',
            type: 'boolean',
        },
        {
            name: 'haveSettingChildMaterialIds',
            type: 'array',
        }
        
    ],
})