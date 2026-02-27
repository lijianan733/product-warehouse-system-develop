/**
 * Created by admin on 2019/4/11.
 */
Ext.define("CGP.compose.dspagetemplateconfig.model.Dspagetemplateconfig", {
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
            name: 'templateFileName',
            type: 'string'
        }, {
            name: 'templateFileNameV2',
            type: 'string'
        },
        {
            name: 'dataSourceId',
            type: 'int'
        },
        {
            name: 'pageType',
            type: 'string'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'displayName',
            type: 'string',
            convert: function (value, record) {
                return record.get('pageType') + '(' + record.get('_id') + ')';
            }
        },
        {
            name: 'impressionPlaceholders',
            type: 'array'
        },
        {
            name: 'placeholders',
            type: 'array'
        }
    ],
    autoLoad: true,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/dynamicsize/pagetemplates',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
