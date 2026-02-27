Ext.define('Ext.ux.configuration.MenuModel', {
    extend: 'Ext.data.Model'
    , idProperty: 'Oid'
    , fields: [
        { name: 'Oid', type: 'string' }
        , { name: 'ParentId', type: 'string' }
        , { name: 'Name', type: 'string' }
        , { name: 'Icon', type: 'string' }
        , { name: 'NavigateUrl', type: 'string' }
        , { name: 'Target', type: 'string' }
    ]
});