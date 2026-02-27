Ext.define('CGP.mmaterialprocess.processes.model.Process', {
    extend: 'Ext.data.Model',
    /**
     * @cfg {Object[]} fields
     * field配置
     */
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string',
            defaultValue: undefined,
            useNull: true
        },
        {
            name: 'name',
            type: 'string'
        },
        {
            name: 'description', // 邮箱
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string'
        },
        {
            name: 'tech',
            type: 'object'
        },
        {
            name: 'children',
            type: 'array',
            defaultValue: undefined
        },
        {
            name: 'inputs',
            type: 'array'
        },
        {
            name: 'outputs',
            type: 'array'
        }, {
            name: 'isCritical',
            type: 'array',
            convert: function (value) {
                if(!Ext.isEmpty(value)){
                    return value.join(',');
                }else{
                    return '';
                }
            }
        }
    ],
    /**
     * @cfg {Ext.data.Proxy} proxy
     * model proxy
     */
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/printers',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});