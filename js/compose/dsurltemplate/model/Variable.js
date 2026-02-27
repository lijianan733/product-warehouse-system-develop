Ext.define("CGP.compose.dsurltemplate.model.Variable", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    /**
     * @cfg {Object[]} fields
     * field配置
     */
    fields: [
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'value',
            type: 'string'
        },
        {
            name: 'valueSelector',
            type: 'string'
        },
        {
            name: 'expression',
            type: 'string'
        },
        {
            name: 'type',
            type: 'string',
            convert: function (value, record) {
                var raw = record.raw;
                if (raw.value) {
                    return 'constant';
                } else if (raw.valueSelector) {
                    return 'jsonPath';
                } else if (raw.expression) {
                    return 'expression';
                }
            }
        }

    ]
});