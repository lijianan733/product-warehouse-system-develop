Ext.define('CGP.product.view.productconfig.productviewconfig.view.viewconfigv3.model.NavigationModel', {
    extend: 'Ext.data.Model',
    idProperty: 'id',
    fields: [
        {
            name: 'id',
            type: 'number'
        },
        {
            name: 'clazz',
            type: 'string'
        },
        {
            name: 'parent',
            type: 'object'
        },
        {
            name: 'description',
            type: 'string'
        }, {name: 'isLeaf', type: 'boolean'}, {
            name: 'leaf',
            type: 'boolean',
            convert: function (value, record) {
                return record.get('isLeaf');
            }
        }, {
            name: 'isOrderly',
            type: 'boolean'
        }, {
            name: 'useHistory',
            type: 'boolean'
        }, {
            name: 'navItemQuantityExpression',
            type: 'object'
        }, {
            name: 'verifyType',
            type: 'string'
        },
        {
            name: 'sortOrder',
            type: 'number'
        },
        //旧的配置
        {
            name: 'displayName',
            type: 'string'
        },
        //新的配置
        {
            name: 'displayNameKey',
            type: 'string'
        },
        {
            name: 'displayTitle',
            type: 'string'
        }, {
            name: 'targetSelector',
            type: 'object'
        }, {
            name: 'navItemIndexExpression',
            type: 'object'
        }, {
            name: 'displayNameExpreassion',
            type: 'object'
        }, {
            name: 'displayTitle',
            type: 'object'
        }, {
            name: 'displayContentExpression',
            type: 'object'
        }, {
            name: 'targetSelectorExpression',
            type: 'object'
        }, {
            name: 'dispatchEventExpression',
            type: 'object'
        },
        {
            name: 'editViewConfigData',
            type: 'object'
        }

    ]
});
