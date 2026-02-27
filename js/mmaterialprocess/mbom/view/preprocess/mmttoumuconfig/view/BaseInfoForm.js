/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.BaseInfoForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    title: i18n.getKey('baseInfo'),
    itemId: 'baseInfoForm',
    isValidForItems: true,
    defaults: {
        padding: '10 25 5 25',
        width: 350,
        allowBlank: false
    },
    isReadOnly: false,
    setValue: function (data) {
        var me = this;
        if (data) {
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                if (item.name == 'mmt') {
                    item.setValue(data['mmt']._id);
                } else {
                    item.setValue(data[item.getName()] ? data[item.getName()] : null);
                }
            }
        }

    },
    getValue: function (data) {
        var me = this;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            result[item.getName()] = item.getValue();
        }
        result.mmt = {
            clazz: 'com.qpp.qris.eds.domain.material.MMType',
            _id: result.mmt
        };
        return result;
    },
    initComponent: function () {
        var me = this;
        me.defaults.readOnly = me.isReadOnly;
        me.items = [
            {
                xtype: 'textfield',
                name: 'mmt',
                hidden: true,
                itemId: 'mmt',
                value: me.mmtId,
                fieldLabel: i18n.getKey('mmt')
            },
            {
                xtype: 'textfield',
                name: 'name',
                itemId: 'name',
                fieldLabel: i18n.getKey('description')
            },
            {
                xtype: 'valueexfield',
                name: 'isMatched',
                itemId: 'isMatched',
                fieldLabel: i18n.getKey('isMatched'),
                commonPartFieldConfig: {
                    uxTextareaContextData: true,
                    defaultValueConfig: {
                        type: 'Boolean',
                        typeSetReadOnly: true
                    }
                }
            }
        ];
        me.callParent();
    }

})

