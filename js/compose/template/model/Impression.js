/**
 * Created by admin on 2020/8/12.
 */
Ext.define("CGP.compose.template.model.Impression", {
    extend: 'Ext.data.Model',
    //idProperty: '_id',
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
            name: 'format',
            type: 'string',
            convert:function (v,rec){
                return rec.get("name").substr(rec.get("name").lastIndexOf('.')+1);
            }
        },
        {
            name: 'md5',
            type: 'string'
        },
        {
            name: 'url',
            type: 'string'
        }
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