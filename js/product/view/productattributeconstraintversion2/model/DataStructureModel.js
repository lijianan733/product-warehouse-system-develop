Ext.define('CGP.product.view.productattributeconstraintversion2.model.DataStructureModel', {
    extend: 'Ext.data.Model',
    idProperty : 'id',
    fields: [
        {
            name: 'id',
            type: 'string'
        },
        {
            name: 'optionId',
            type: 'string'
        },
        {
            name: 'attributeId',
            type: 'int'
        },{
            name: 'attributeName',
            type: 'string'
        },{
            name: 'optionName',
            type: 'string'
        },{
            name: 'leaf',
            type: 'boolean'
        }

    ]
});
