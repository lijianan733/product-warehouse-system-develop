Ext.Loader.syncRequire([]);
Ext.define('CGP.mmaterialprocess.processes.view.BaseInfo', {
    extend: 'Ext.form.Panel',
    layout: {
        type: 'table',
        columns: 1
    },
    itemId: 'information',
    bodyStyle: 'padding:30px',
    autoScroll: true,
    fieldDefaults: {
        labelAlign: 'left',
        width: 380,
        readOnly: true,
        labelWidth: 100,
        validateOnChange: false,
        plugins: [
            {
                ptype: 'uxvalidation'
            }
        ]
    },

    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('information');

        var id = JSGetQueryString('id');
        me.items = [
            {
                name: 'name',
                xtype: 'textfield',
                fieldLabel: 'name',
                itemId: 'name',
                readOnly: true,
                width: 350,
                allowBlank: false
            },
            {
                name: 'tech',
                xtype: 'textfield',
                width: 350,
                itemId: 'technology',
                fieldLabel: i18n.getKey('technology')
            },
            {
                name: 'description',
                xtype: 'textfield',
                width: 350,
                itemId: 'description',
                fieldLabel: i18n.getKey('description')
            },{
                name: 'isCritical',
                xtype: 'textfield',
                width: 350,
                itemId: 'isCritical',
                fieldLabel: i18n.getKey('isCritical')
            }
        ];
        me.callParent(arguments);
    },

    refreshData: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.xtype == 'treefield') {
                item.setSubmitValue(data)
            } else if (item.xtype == 'singlegridcombo') {
                item.setSingleValue(data[item.name]);
            }
            else {
                item.setValue(data[item.name]);
            }
            if (item.name == 'tech') {
                if (!Ext.isEmpty(data[item.name])) {
                    item.setValue(data[item.name].name + '(' + data[item.name]._id + ')')
                }
            }
        })
    },

    copy: function (data) {
        var me = this;
        me.getComponent('id').setValue("");
        data.id = null;
    }

});