Ext.define('CGP.mmaterialprocess.processes.model.ProcessIO', {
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
            name: 'qty',
            type: 'double'
        },
        {
            name: 'material', // 邮箱
            type: 'object'
        },
        {
            name: 'processId',
            type: 'string'
        },
        {
            name: 'bomItem',
            type: 'object'
        },
        {
            name: 'isVirtual',
            type: 'boolean'
        },
        {
            name: 'clazz',
            type: 'string'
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