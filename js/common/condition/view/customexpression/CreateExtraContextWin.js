/**
 * @Description:添加额外上下文的选择窗口
 * @author nan
 * @date 2024/8/8
 */
Ext.define('CGP.common.condition.view.customexpression.CreateExtraContextWin', {
    extend: 'Ext.window.Window',
    title: '额外上下文',
    modal: true,
    constrain: true,
    layout: 'fit',
    items: null,
    bbar: null,
    customConditionWindow: null,
    contentPanel: null,//存放各种上下文panel的父panel
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                defaults: {
                    width: 350,
                    margin: '5 25',
                    allowBlank: false,
                },
                items: [
                    {
                        xtype: 'combo',
                        name: 'type',
                        itemId: 'type',
                        fieldLabel: i18n.getKey('类型'),
                        editable: false,
                        valueField: 'value',
                        displayField: 'display',
                        value: 'material',
                        store: {
                            xtype: 'store',
                            fields: [
                                'value',
                                'display'
                            ],
                            data: [
                                {
                                    value: 'material',
                                    display: '物料上下文'
                                }
                            ]
                        },
                    },
                    {
                        xtype: 'materialselectfield',
                        name: 'materialId',
                        itemId: 'materialId',
                        store: Ext.create('CGP.material.store.MaterialOnlyType'),
                        fieldLabel: i18n.getKey('material'),
                    },
                ]
            }
        ];
        me.bbar = {
            xtype: 'bottomtoolbar',
            saveBtnCfg: {
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.getComponent('form');
                    if (form.isValid()) {
                        var data = form.getValue();
                        var extraContent1 = JSBuildMaterialContentData(null, 'materialAttrs', data.materialId)
                        if (extraContent1.length > 0) {
                            var store = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                                data: extraContent1
                            });
                            var config = win.customConditionWindow.buildNormalPanel('extra_' + data.materialId, '额外上下文', store);
                            win.contentPanel.add(config);
                            //全部上下文中添加额外上下文信息
                            me.customConditionWindow.contentAttributeStore.proxy.data = me.customConditionWindow.contentAttributeStore.proxy.data.concat(extraContent1);
                            me.customConditionWindow.contentAttributeStore.load();
                            win.close();
                        } else {
                            Ext.Msg.alert('提示', '该物料Spu属性为空');
                        }
                    }
                }
            }
        };
        me.callParent();
    }
})

