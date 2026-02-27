/**
 * @Description:请求参数
 * @author nan
 * @date 2024/8/1
 */
Ext.Loader.syncRequire([
    'CGP.compose.dsurltemplate.store.Variable'
])
Ext.define('CGP.compose.dspagetemplatequickcreate.view.RequestParam', {
    extend: 'Ext.ux.form.GridFieldWithCRUDV2',
    alias: 'widget.request_param',
    actionRemoveHidden: true,
    initComponent: function () {
        var store = Ext.create('CGP.compose.dsurltemplate.store.Variable');
        var me = this;
        me.gridConfig = {
            store: store,
            columns: [
                {
                    header: i18n.getKey('name'),
                    dataIndex: 'name',
                    width: 150,
                    editor: {
                        allowBlank: false
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    header: i18n.getKey('value'),
                    dataIndex: 'value',
                    flex: 1,
                    renderer: function (value, metaData, record) {
                        var value = record.get('value');
                        var valueSelector = record.get('valueSelector');
                        var expression = record.get('expression');
                        if (value) {
                            return '固定值：' + value;
                        } else if (valueSelector) {
                            return 'jsonPath：' + valueSelector;
                        } else if (expression) {
                            return '表达式：' + expression;
                        }
                    }
                },
            ]
        };
        me.winConfig = {
            winTitle: null,
            setValueHandler: null,//新建和修改的具体操作
            formConfig: {
                itemId: 'form',
                border: false,
                defaults: {
                    margin: '5 25 5 25',
                    width: 450,
                },
                items: [
                    {
                        xtype: 'textfield',
                        name: 'name',
                        fieldLabel: i18n.getKey('name'),
                        itemId: 'name',
                        allowBlank: false,
                        listeners: {
                            change: function (field, newValue, oldValue) {
                                var value = field.ownerCt.getComponent('value');
                                var value2 = field.ownerCt.getComponent('value2');
                                var type = field.ownerCt.getComponent('type').getValue();
                                if (type == 'constant') {
                                    value.setVisible(newValue != 'palette');
                                    value.setDisabled(newValue == 'palette');
                                    value2.setVisible(newValue == 'palette');
                                    value2.setDisabled(newValue != 'palette');
                                }
                            }
                        }
                    },
                    {
                        xtype: 'combo',
                        fieldLabel: '取值方式',
                        name: 'type',
                        itemId: 'type',
                        allowBlank: false,
                        valueField: 'value',
                        displayField: 'display',
                        editable: false,
                        value: 'constant',
                        store: {
                            xtype: 'store',
                            data: [
                                {
                                    value: 'constant',
                                    display: '固定值'
                                },
                                {
                                    value: 'jsonPath',
                                    display: 'jsonPath'
                                },
                                {
                                    value: 'expression',
                                    display: '表达式'
                                }
                            ],
                            fields: [
                                'value', 'display'
                            ]
                        },
                        listeners: {
                            change: function (field, newValue, oldValue) {
                                var name = field.ownerCt.getComponent('name');
                                var nameValue = name.getValue();
                                var value = field.ownerCt.getComponent('value');
                                var value2 = field.ownerCt.getComponent('value2');
                                var valueSelector = field.ownerCt.getComponent('valueSelector');
                                var expression = field.ownerCt.getComponent('expression');
                                value.setVisible(newValue == 'constant' && nameValue != 'palette');
                                value.setDisabled(newValue != 'constant' && nameValue != 'palette');
                                value2.setVisible(newValue == 'constant' && nameValue == 'palette');
                                value2.setDisabled(newValue != 'constant' && nameValue == 'palette');
                                valueSelector.setVisible(newValue == 'jsonPath');
                                valueSelector.setDisabled(newValue != 'jsonPath');
                                expression.setVisible(newValue == 'expression');
                                expression.setDisabled(newValue != 'expression');
                            }
                        }
                    },
                    {
                        xtype: 'textfield',
                        name: 'value',
                        fieldLabel: i18n.getKey('固定值'),
                        itemId: 'value',
                    },
                    {
                        xtype: 'multicombobox',
                        name: 'value',
                        fieldLabel: i18n.getKey('固定值'),
                        itemId: 'value2',
                        hidden: true,
                        disabled: true,
                        displayField: 'display',
                        valueField: 'value',
                        editable: false,
                        multiSelect: true,
                        diySetValue: function (data) {
                            data = Ext.isEmpty(data) ? '[]' : data;
                            try {
                                var data = Ext.JSON.decode(data)
                                this.setValue(data);
                            } catch (e) {

                            }
                        },
                        diyGetValue: function () {
                            var data = this.getValue();
                            if (Ext.Array.contains(data, 'All')) {
                                return '["All"]';
                            } else if (data.length == (this.store.getCount() - 1)) {
                                return '["All"]';
                            } else {
                                return Ext.JSON.encode(data);
                            }
                        },
                        store: {
                            xtype: 'store',
                            fields: ['value', 'display'],
                            data: [
                                {
                                    value: 'All',
                                    display: 'All'
                                },
                                {
                                    value: 'Cut',
                                    display: 'Cut'
                                }, {
                                    value: 'Bleeds',
                                    display: 'Bleeds'
                                }, {
                                    value: 'Folding',
                                    display: 'Folding'
                                }, {
                                    value: 'Safe',
                                    display: 'Safe'
                                }, {
                                    value: 'Text',
                                    display: 'Text'
                                }, {
                                    value: 'Needle',
                                    display: 'Needle'
                                }, {
                                    value: 'Emboss',
                                    display: 'Emboss'
                                }, {
                                    value: 'Crease',
                                    display: 'Crease'
                                }, {
                                    value: 'Score',
                                    display: 'Score'
                                }, {
                                    value: 'Half threading',
                                    display: 'Half threading'
                                }, {
                                    value: 'Tansparent_Line',
                                    display: 'Tansparent_Line'
                                }, {
                                    value: 'position line',
                                    display: 'position line'
                                }, {
                                    value: 'Graphics',
                                    display: 'Graphics'
                                },
                                {
                                    value: 'back line',
                                    display: 'back line'
                                }, {
                                    value: 'Counter_Channel',
                                    display: 'Counter_Channel'
                                },
                                {
                                    value: 'white position line',
                                    display: 'white position line'
                                },
                                {
                                    value: 'Bleeds_Cut_White_Mask',
                                    display: 'Bleeds_Cut_White_Mask'
                                },
                                {
                                    value: 'Text_White_Backgroud',
                                    display: 'Text_White_Backgroud'
                                },
                                {
                                    value: 'Description',
                                    display: 'Description'
                                }]
                        }
                    },
                    {
                        xtype: 'textarea',
                        name: 'valueSelector',
                        hidden: true,
                        disabled: true,
                        fieldLabel: i18n.getKey('valueSelector'),
                        itemId: 'valueSelector'
                    }, {
                        xtype: 'textarea',
                        name: 'expression',
                        hidden: true,
                        disabled: true,
                        fieldLabel: i18n.getKey('expression'),
                        itemId: 'expression'
                    }]
            }
        };
        me.callParent();
    }
})
