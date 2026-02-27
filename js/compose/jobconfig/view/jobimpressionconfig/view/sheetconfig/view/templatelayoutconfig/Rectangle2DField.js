/**
 * Created by admin on 2020/7/13.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.Rectangle2DField", {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.rectangle2d',
    //minx:['Ext.form.field.Base'],

    fieldDefaults: {
        labelAlign: 'right',
        width: 200,
        labelWidth: 60,
        msgTarget: 'side'
    },
    layout:{
        type: 'hbox',
        align: 'stretch '
    },
    border:false,

    initComponent: function () {
        var me=this;

        me.items=[
            {
                xtype: 'numberfield',
                name: 'x',
                fieldLabel: i18n.getKey('x'),
                itemId: 'x',
                value:0,
                allowBlank: false
            },
            {
                xtype: 'numberfield',
                name: 'y',
                fieldLabel: i18n.getKey('y'),
                itemId: 'y',
                value:0,
                allowBlank: false
            },
            {
                xtype: 'numberfield',
                name: 'width',
                fieldLabel: i18n.getKey('width'),
                itemId: 'width',
                allowBlank: false
            },
            {
                xtype: 'numberfield',
                name: 'height',
                fieldLabel: i18n.getKey('height'),
                itemId: 'height',
                allowBlank: false
            }];
        me.callParent(arguments);
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        if (me.rendered == true) {
            me.items.items.forEach(function (item) {
                if (item.isValid() == false) {
                    isValid = false;
                }
            });
        }
        return isValid;
    },
    getValue:function(){
        var me = this,data={};
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            data[item.name] = item.getValue();
        });
        return data;
    },

    setValue:function(data){
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            item.setValue(data[item.name]);
        })
    }
});
