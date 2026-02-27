Ext.define("CGP.virtualcotainerobject.view.ContentMapItems", {
    extend: 'Ext.form.Panel',
    alias: 'widget.contentmapitems',
    requires: [
        'CGP.common.field.TemplateUpload'
    ],
    autoScroll: false,
    fieldDefaults: {
        labelAlign: 'right',
        labelWidth: 120,
        msgTarget: 'side',
    },

    data: null,
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'contentmapgrid',
                itemId: 'contentMapGrid',
                width:'100%',
                minHeight: 200,
            },
            {
                xtype: 'contentmapedit',
                itemId: 'contentMapEdit',
                hidden: true,
                width:'100%',
                border: 0,
                margin: '5 20'
            }

        ];
        me.callParent(arguments);
    },
    listeners: {
        // afterrender: function (comp) {
        //     if (!Ext.isEmpty(comp.data)) {
        //         comp.setValue(comp.data);
        //     }
        // }
    },

    triggerShow: function (showComp, hideComp) {
        showComp.show();
        showComp.enable();
        hideComp.hide();
        hideComp.disable();
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        if (me.rendered == true) {
            me.items.items.forEach(function (item) {
                if (!item.hidden && item.isValid() == false) {
                    isValid = false;
                }
            });
        }
        return isValid;
    },
    setValue: function (data) {
        var me = this;
        me.data = data;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (!item.hidden) {
                if (item.xtype == 'contentmapgrid') {
                    item.setSubmitValue(data);
                } else {
                    item.setValue(data);
                }
            }
        })
    },
    getValue: function () {
        var me = this;
        var data = me.data || {};
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (!item.hidden) {
                data = item.diyGetValue?item.diyGetValue():item.getValue();
            }
        });
        return data;
    }
});
