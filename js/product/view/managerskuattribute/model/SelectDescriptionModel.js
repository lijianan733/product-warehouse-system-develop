/**
 * @author xiu
 * @date 2023/2/20
 */
Ext.define('CGP.product.view.managerskuattribute.model.SelectDescriptionModel', {
    extend: 'Ext.data.Model',
    idProperty: 'id',
    fields: [
        {
            name: 'id',
            type: 'int',
            useNull: true
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.cgp.domain.attribute.Attribute'
        },
        {
            name: 'code',
            type: 'string'
        },
        {
            name: 'inputType',
            type: 'string'
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'options',
            type: 'array'
        },
        {
            name: 'required',
            type: 'boolean'
        },
        {
            name: 'selectType',
            type: 'string'
        },
        {
            name: 'showInFrontend',
            type: 'boolean'
        },
        {
            name: 'sortOrder',
            type: 'number'
        },
        {
            name: 'validationExp',
            type: 'string'
        },
        {
            name: 'valueType',
            type: 'string'
        }
    ],
});
