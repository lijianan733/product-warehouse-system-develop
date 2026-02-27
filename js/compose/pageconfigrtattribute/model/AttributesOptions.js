Ext.define("CGP.compose.pageconfigrtattribute.model.AttributesOptions", {
    extend: 'Ext.data.Model',

    fields: [{
        name: 'displayValue',
        type: 'string'
    }, {
        name: 'sortOrder',
        type: 'int',
        useNull: true
    },
        'name',
        "value"

    ]
});
