/**
 * Created by admin on 2020/8/12.
 */
Ext.define("CGP.compose.jobdirective.model.DirectiveLog", {
    extend: 'Ext.data.Model',
    /**
     * @cfg {Object[]} fields
     * field配置
     */
    fields: [
        {
            name: 'status',
            type: 'string'
        },
        {
            name: 'message',
            type: 'string'
        },
        {
            name: 'modifiedDate',
            type: 'number'
        }
    ]
});