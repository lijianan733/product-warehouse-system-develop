/**
 * Created by nan on 2019/5/25.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.model.SkuAttributeModel', {
    extend: 'Ext.data.Model',
    idProperty: 'id',
    fields: [{
        name: 'id',
        type: 'int',
        useNull: true
    }, {
        name: 'bindProductId',
        type: 'int',
        useNull: true
    }, {
        name: 'sortOrder',
        type: 'int'
    }, 'code', 'name', {
        name: 'required',
        type: 'boolean'
    }, 'inputType', 'validationExp', {
        name: 'showInFrontend',
        type: 'boolean'
    }, {
        name: 'useInCategoryNavigation',
        type: 'boolean'
    }, 'displayName', {
        name: 'options',
        type: 'array'
    }, 'value', {
        name: 'attributeValueId',
        type: 'int'
    }, {
        name: 'sku',
        type: 'boolean'
    }]
})

