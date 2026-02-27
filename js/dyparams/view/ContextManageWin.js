/**
 * @Description:
 * @author nan
 * @date 2023/12/12
 */
Ext.define("CGP.dyparams.view.ContextManageWin", {
    extend: "Ext.window.Window",
    modal: true,
    constrain: true,
    title: '动态赋值参数列表',
    layout: 'fit',
    width: 600,
    minHeight: 350,
    maxHeight: 550,
    contextStore: null,//上下文store
    initComponent: function () {
        var me = this;
        var data = me.contextStore.proxy.data.map(function (item) {
            return {
                name: item.key,
                valueType: item.valueType,
                description: item.name,
                clazz: 'com.qpp.cgp.domain.bom.dynamic.BuildInDynamicParameter'
            };
        });
        me.items = [{
            xtype: 'gridwithcrud',
            autoScroll: true,
            itemId: 'grid',
            store: {
                xtype: 'store',
                fields: [
                    {
                        name: 'clazz',
                        type: 'string',
                        defaultValue: 'com.qpp.cgp.domain.bom.dynamic.BuildInDynamicParameter'
                    },
                    {name: 'valueType', type: 'string'},
                    {name: 'name', type: 'string'},
                    {name: 'description', type: 'string'}
                ],
                proxy: {
                    type: 'memory',
                },
                data: data
            },
            resourceName: '参数',
            columns: [
                {
                    dataIndex: 'name',
                    text: '参数名'
                }, {
                    dataIndex: 'valueType',
                    text: '值类型'
                }, {
                    flex: 1,
                    dataIndex: 'description',
                    text: '描述'
                }
            ],
            winConfig: {
                formConfig: {
                    isValid: function () {
                        var isValid = true;
                        var me = this;
                        var errors = {};
                        this.msgPanel.hide();
                        for (var i = 0; i < me.items.items.length; i++) {
                            var item = me.items.items[i];
                            if (item.isValid() == false) {
                                isValid = false;
                                var errorInfo = item.getErrors();
                                errors[item.getFieldLabel()] = errorInfo;
                            }
                        }
                        var data = me.getValues();
                        var win = me.ownerCt;
                        win.outGrid.store.proxy.data.map(function (item, index) {
                            if (index != win?.record?.index) {
                                if (item.name == data.name) {
                                    isValid = false;
                                    Ext.Msg.alert('prompt', '已经存在同一参数名的配置');
                                    errors['参数名'] = '已经存在同一参数名的配置';
                                }
                            }
                        });
                        isValid ? null : this.showErrors(errors);
                        return isValid;
                    },
                    items: [
                        {
                            xtype: 'textfield',
                            name: 'name',
                            itemId: 'name',
                            vtype: 'code',
                            fieldLabel: '参数名'
                        },
                        {
                            xtype: 'combo',
                            name: 'valueType',
                            allowBlank: false,
                            editable: false,
                            itemId: 'valueType',
                            fieldLabel: i18n.getKey('valueType'),
                            valueField: 'value',
                            displayField: 'name',
                            store: {
                                xtype: 'store',
                                fields: ['name', 'value'],
                                data: [
                                    {name: 'Boolean', value: 'Boolean'},
                                    {name: 'String', value: 'String'},
                                    {name: 'Array', value: 'Array'},
                                    {name: 'Number', value: 'Number'},
                                ]
                            },
                        },
                        {
                            xtype: 'textarea',
                            height: 80,
                            allowBlank: true,
                            name: 'description',
                            itemId: 'description',
                            fieldLabel: '描述'
                        },
                        {
                            xtype: 'hiddenfield',
                            name: 'clazz',
                            itemId: 'clazz',
                            value: "com.qpp.cgp.domain.bom.dynamic.BuildInDynamicParameter"
                        }
                    ]
                }
            }
        }];
        me.bbar = {
            xtype: 'bottomtoolbar',
            saveBtnCfg: {
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var grid = win.getComponent('grid');
                    var data = Ext.clone(grid.store.proxy.data);
                    window.dynamicValueConfig.parameters = data;
                    win.contextStore.proxy.data = CGP.dyparams.mixins.ExtraComponent.buildPCSContextData(data);
                    win.contextStore.load();
                    win.close();
                }
            }
        };
        me.callParent();
    }
})