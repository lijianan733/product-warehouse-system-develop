/**
 * @Description:
 * @author nan
 * @date 2023/4/14
 */
Ext.define("CGP.materialdescriptioninfo.store.CustomizeDescStore", {
    extend: 'Ext.data.Store',
    idProperty: 'key',
    fields: [
        {
            name: 'key',
            type: 'string'
        },
        {
            name: 'value',
            type: 'object'
        },
        {
            name: 'valueType',
            type: 'string',
            convert: function (value, record) {
                if (value) {
                    return value;
                } else {
                    return record.raw.value.type;
                }
            }
        },
        {
            name: 'mappingRules',
            type: 'array'
        }
    ],
    proxy : {
        type : 'pagingmemory'
    }
});
