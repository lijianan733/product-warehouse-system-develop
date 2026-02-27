/**
 *详细页
 **/
Ext.syncRequire([
    'CGP.mmaterialprocess.mbom.viewreadonly.information.views.UxFieldContainer',
    'CGP.mmaterialprocess.mbom.viewreadonly.MaterialCategoryGridField'
]);
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.information.BaseInfo', {
    extend: 'Ext.form.Panel',
    alias: 'widget.infodetail',

    padding: 30,
    defaultType: 'textfield',
    defaults: {
        width: 450,
        readOnly: true,
        labelAlign: 'left',
        labelWidth: 50
    },
    itemId: 'baseInfo',
    /**
     *重写
     */
    getValues: function () {
        var me = this;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.xtype == 'gridfield') {
                result[item.getName()] = item.getSubmitValue();
            } else if (item.xtype == 'materialCategoryGridFieldreadonly') {
                result[item.getName()] = item.getSubmitValue();
            } else {
                result[item.getName()] = item.getValue();
            }
        }
        result.type = result.type_valueEx;
        return result;
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                fieldLabel: i18n.getKey('id'),
                name: '_id',
                //hidden: true,
                fieldStyle: 'background-color:silver',
                itemId: 'id',
                readOnly: true
            },
            {
                fieldLabel: i18n.getKey('type'),
                name: 'type',
                //hidden: true,
                fieldStyle: 'background-color:silver',
                readOnly: true,
                itemId: 'type'
            },
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('status'),
                name: 'state',
                editable: false,
                readOnly: true,
                fieldStyle: 'background-color:silver',
                store: Ext.create('Ext.data.Store', {
                    fields: ['name', {name: 'value', type: 'string'}],
                    data: [
                        {name: '正在使用', value: 'Effective'},
                        {name: '未使用', value: 'Ineffective'}
                    ]
                }),
                queryMode: 'local',
                displayField: 'name',
                valueField: 'value',
                allowBlank: false,
                itemId: 'state'
            },
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('isVirtual') + i18n.getKey('material'),
                name: 'isVirtual',
                editable: false,
                store: Ext.create('Ext.data.Store', {
                    fields: ['name', {name: 'value', type: 'boolean'}],
                    data: [
                        {
                            name: '是', value: true
                        },
                        {
                            name: '否', value: false
                        }
                    ]
                }),
                queryMode: 'local',
                displayField: 'name',
                valueField: 'value',
                allowBlank: false,
                itemId: 'isVirtual'
            }, {
                fieldLabel: i18n.getKey('name'),
                name: 'name',
                itemId: 'name'
            }, {
                fieldLabel: i18n.getKey('unit'),
                name: 'unit',
                itemId: 'unit'
            }, {
                fieldLabel: i18n.getKey('parentId'),
                name: 'parentId',
                hidden: true,
                fieldStyle: 'background-color:silver',
                readOnly: true,
                itemId: 'parentId'
            },
            {
                xtype: 'valueexfield',
                name: 'type_valueEx',
                itemId: 'type_valueEx',
                fieldLabel: i18n.getKey('type'),
                allowBlank: false,
                diyValueExInputConfig: {
                    xtype: 'combo',
                    editable: true,
                    displayField: 'display',
                    valueField: 'value',
                    allowBlank: false,
                    store: {
                        xtype: 'store',
                        fields: [
                            'value', 'display'
                        ],
                        data: [
                            {
                                value: 'Product', display: 'Product'
                            },
                            {
                                value: 'NonProduct', display: 'NonProduct'
                            }
                        ]
                    },
                },
                commonPartFieldConfig: {
                    uxTextareaContextData: true,
                    defaultValueConfig: {
                        type: 'String',
                        clazz: 'com.qpp.cgp.value.ConstantValue',
                        typeSetReadOnly: true,
                        clazzSetReadOnly: false
                    }
                }
            },
            {
                xtype: 'materialCategoryGridFieldreadonly'
            },
            {
                fieldLabel: i18n.getKey('description'),
                xtype: 'textarea',
                name: 'description',
                itemId: 'description'
            }];
        me.title = i18n.getKey('information');
        me.callParent();
    },
    refreshData: function (data) {
        var displayType = {
            MMU: 'MMU',
            MMType: 'MMT'
        };
        var me = this;
        Ext.Array.each(me.items.items, function (item) {
            if (item.name == 'parentId') {
                if (data.parent) {
                    item.setValue(data.parent['idReference']);
                    item.setVisible(true);
                } else {
                    item.setValue();
                    item.setVisible(false);
                }
            } else if (item.name == 'type') {
                item.setValue(displayType[data.clazz.split('.').pop()]);
            } else if (item.name == 'type_valueEx') {
                item.setValue(data['type']);
            } else if (item.name == 'categories') {
                item.setInitialValue(data[item.name]);
            } else {
                item.setValue(data[item.name]);

            }
        });
    }
});
