/**
 * Created by admin on 2020/8/12.
 */
Ext.define("CGP.compose.template.model.Template", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    /**
     * @cfg {Object[]} fields
     * field配置
     */
    fields: [
        {
            name: '_id',
            type: 'int',
            useNull: true
        },
        {
            name: 'fileName',
            type: 'string'
        },
        {
            name: 'format',
            type: 'string'
        },
        {
            name: 'md5',
            type: 'string'
        },
        {
            name: 'templateType',
            type: 'string'
        },
        {
            name: 'createdBy',
            type: 'string'
        },
        {
            name: 'modifiedDate',
            type: 'number',
            convert: function (value) {
                if (Ext.isEmpty(value)) {
                    return null;
                } else {
                    return new Date(value)
                }
            },
            serialize: function (value) {
                var time = value.getTime();
                return time;
            }
        },
    ],
    autoLoad: true,

    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/templates/logs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});