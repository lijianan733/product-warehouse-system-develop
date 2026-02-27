/**
 * @author xiu
 * @date 2023/12/8
 */
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.model.mainModel', {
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
            name: 'description',
            type: 'string'
        },
        {
            name: 'imagePath',
            type: 'string'
        },
        {
            name: 'condition',
            type: 'object'
        },
        {
            name: 'conditionDTO',
            type: 'object',
        },
        {
            name: 'materialViewType',
            type: 'object',
        }
    ],
})