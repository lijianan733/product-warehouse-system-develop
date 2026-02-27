/**
 * Created by admin on 2020/9/15.
 */
Ext.define("CGP.compose.dssheettemplateconfig.view.PlaceHolderVariable", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires:[],
    fieldDefaults: {
        labelAlign: 'right',
        width: 380,
        labelWidth: 100,
        msgTarget: 'side'
    },
    autoScroll: true,
    scroll: 'vertical',
    border:false,
    padding:'20',
    data: null,
    initComponent: function () {
        var me = this;
        me.items=[
            {
                xtype: 'textfield',
                name: 'description',
                fieldLabel: i18n.getKey('description'),
                itemId: 'description',
                allowBlank: false
            },
            {
                xtype: 'textfield',
                name: 'selector',
                fieldLabel: i18n.getKey('selector'),
                itemId: 'selector',
                allowBlank: false
            },
            {
                xtype: 'textareafield',
                name: 'attributes',
                fieldLabel: i18n.getKey('attributes'),
                itemId: 'attributes',
                allowBlank: false
            },
            {
                xtype: 'textareafield',
                name: 'expression',
                fieldLabel: i18n.getKey('expression'),
                itemId: 'expression',
                allowBlank: false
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
            if(item.name=='attributes'){
                item.setValue(data[item.name].toString());
            }
            else{
                item.setValue(data[item.name]);
            }
        })
    },
    getValue: function () {
        var me = this,data={};
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            if(item.name=='attributes'){
                data[item.name]=item.getValue().split(',');
            }
            else{
                data[item.name]=item.getValue();
            }

        });
        return data;
    }
});
