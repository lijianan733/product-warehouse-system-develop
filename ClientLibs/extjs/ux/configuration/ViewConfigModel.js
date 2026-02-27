Ext.define('Ext.ux.configuation.ViewConfigModel', {
    extend: 'Ext.data.Model'
    , idProperty: 'oid'
    , fields: [
        { name: 'oid', type: 'string' }
        , { name: 'headerText', type: 'string' }
        , { name: 'dataField', type: 'string' }
        , { name: 'itemId', type: 'string' }
        , { name: 'xtype', type: 'string' }
        , { name: 'configuration', type: 'string' }
        , { name: 'toolTip', type: 'string' }
        , { name: 'visible', type: 'boolean' }
        , { name: 'visibleIndex', type: 'int' }
    ]
});