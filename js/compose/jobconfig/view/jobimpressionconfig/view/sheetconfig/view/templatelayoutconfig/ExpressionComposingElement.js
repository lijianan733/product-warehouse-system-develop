/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ExpressionComposingElement", {
    extend: "Ext.ux.form.ErrorStrickForm",
    defaults: {
        labelAlign: 'right',
        width: 400,
        labelWidth: 80,
        msgTarget: 'side'
    },
    width: "100%",
    padding: '0 20 20',
    autoScroll: true,
    scroll: 'vertical',
    border: false,
    data: null,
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
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (!item.hidden && data[item.name]) {
                item.setValue(data[item.name]);
            }
        })
    },
    getValue: function () {
        var me = this, data = {"clazz": 'com.qpp.impression.domain.container.ExpressionComposingElementSizeConfig'};
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (!item.hidden) {
                data[item.name] = item.getValue()
            }
        });
        return data;
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'textfield',
                name: 'key',
                fieldLabel: i18n.getKey('key'),
                itemId: 'key',
                allowBlank: false
            },
            {
                xtype: 'valueexfield',
                name: 'width',
                itemId: 'width',
                fieldLabel: i18n.getKey('width'),
                commonPartFieldConfig: {
                    uxTextareaContextData: true,
                    defaultValueConfig: {
                        type: 'Number',
                        clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                        typeSetReadOnly: true,
                        clazzSetReadOnly: false

                    }
                }
            },
            {
                xtype: 'valueexfield',
                name: 'height',
                itemId: 'height',
                fieldLabel: i18n.getKey('height'),
                commonPartFieldConfig: {
                    uxTextareaContextData: true,
                    defaultValueConfig: {
                        type: 'Number',
                        clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                        typeSetReadOnly: true,
                        clazzSetReadOnly: false

                    }
                }
            },
        ]
        me.callParent();
        if (me.data) {
            me.setValue(me.data);
        }
    }
})
