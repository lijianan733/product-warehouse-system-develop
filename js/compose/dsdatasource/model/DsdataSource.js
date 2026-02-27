/**
 * Created by admin on 2019/4/11.
 */
Ext.define("CGP.compose.dsdatasource.model.DsdataSource", {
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
            name: 'type',
            type: 'string'
        },
        {
            name: 'version',
            type: 'int'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'selectors',
            type: 'array'
        }
    ],
    autoLoad: true,

    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/dynamicsize/datasources',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});