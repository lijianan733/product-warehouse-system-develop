/**
 * @Description:
 * @author nan
 * @date 2024/8/2
 */
Ext.define("CGP.compose.dspagetemplatequickcreate.model.Model", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'int',
            useNull: true
        },
        {
            name: 'creator',
            type: 'string',
        },
        {
            name: 'createdDate',
            type: 'string',
            convert: function (value) {
                return new Date(value)
            },
            serialize: function (value) {
                var time = value.getTime();
                return time;
            }
        },
        {
            name: 'type',
            type: 'string',
        },
        {
            name: 'description',
            type: 'string',
        },
        {
            name: 'detail',
            type: 'array',
        },
    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/record/suitBuild',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
