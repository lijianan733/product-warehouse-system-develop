Ext.define('ValueTextModel', {
    extend: 'Ext.data.Model'
    , idProperty: 'Value'
    , fields: [
        { name: 'Value' }
        , { name: 'Text', type: 'string' }
    ]
});