/**
 * @Description:
 * @author nan
 * @date 2023/6/26
 */
Ext.define('CGP.pagecontentschemav3.model.component.Text', {
    extend: 'CGP.pagecontentschemav3.model.component.DisplayObject',
    fields: ['text', 'style'],//会自动拼接在一起
    constructor: function () {
        var me = this;
        console.log(me.fields);
        me.callParent(arguments);
    }
});