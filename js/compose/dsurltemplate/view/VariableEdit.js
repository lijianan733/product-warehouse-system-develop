/**
 * Created by admin on 2020/9/17.
 */
Ext.define("CGP.compose.dsurltemplate.view.VariableEdit", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires: [],
    fieldDefaults: {
        labelAlign: 'right',
        width: 380,
        labelWidth: 100,
        msgTarget: 'side'
    },
    autoScroll: true,
    scroll: 'vertical',
    border: false,
    padding: '20',
    data: null,
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'textfield',
                name: 'name',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name',
                allowBlank: false
            },
            {
                xtype: 'textfield',
                name: 'value',
                fieldLabel: i18n.getKey('value'),
                itemId: 'value'
            },
            {
                xtype: 'textfield',
                name: 'valueSelector',
                fieldLabel: i18n.getKey('valueSelector'),
                itemId: 'valueSelector'
            },
            {
                xtype: 'textareafield',
                name: 'expression',
                fieldLabel: i18n.getKey('expression'),
                itemId: 'expression'
            }
        ];
        me.callParent(arguments);
    },
    listeners: {
        afterrender: function (comp) {
            if (!Ext.isEmpty(comp.data)) {
                comp.setValue(comp.data);
            }
        }
    },


    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            item.setValue(data[item.name]);
        })
    },
    getValue: function () {
        var me = this, data = {};
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            data[item.name] = item.getValue();
        });
        return data;
    }
});
